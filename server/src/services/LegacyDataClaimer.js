/**
 * Before accounts existed, progress was saved without an owner. The first account created
 * takes all of it over, so nothing you already did is lost.
 */
export class LegacyDataClaimer {
  constructor({ progressRepository, attemptRepository, mockRepository, flashcardRepository, flashcardStateRepository }) {
    this.progressRepository = progressRepository;
    this.attemptRepository = attemptRepository;
    this.mockRepository = mockRepository;
    this.flashcardRepository = flashcardRepository;
    this.flashcardStateRepository = flashcardStateRepository;
  }

  async claimFor(userId) {
    await Promise.all([
      this.progressRepository.claimUnowned(userId),
      this.attemptRepository.claimUnowned(userId),
      this.mockRepository.claimUnowned(userId),
    ]);
    const studied = await this.flashcardRepository.findAll({ reviews: { $gt: 0 } });
    if (studied.length) {
      await this.flashcardStateRepository.model.insertMany(
        studied.map((card) => ({ user: userId, cardKey: card.key, box: card.box, nextReviewAt: card.nextReviewAt, reviews: card.reviews, lapses: card.lapses })),
        { ordered: false },
      ).catch(() => {});
    }
  }
}

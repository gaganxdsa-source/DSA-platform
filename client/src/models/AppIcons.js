import {
  AimOutlined, AppstoreOutlined, ApartmentOutlined, BookOutlined, BuildOutlined, BulbOutlined, CalendarOutlined,
  CaretRightOutlined, CheckCircleOutlined, CheckOutlined, ClockCircleOutlined, CloseOutlined, CodeOutlined,
  CreditCardOutlined, DatabaseOutlined, ExperimentOutlined, FieldTimeOutlined, FontSizeOutlined, HomeOutlined,
  LeftOutlined, LinkOutlined, LockOutlined, MenuOutlined, NumberOutlined, PlaySquareOutlined, ProfileOutlined,
  QuestionCircleOutlined, RiseOutlined, RocketOutlined, ShareAltOutlined, SortAscendingOutlined, StarOutlined,
  SwapOutlined, TableOutlined, ThunderboltOutlined, TrophyOutlined, UnorderedListOutlined, VideoCameraOutlined,
  RetweetOutlined, RollbackOutlined, DeploymentUnitOutlined, WarningOutlined, EnvironmentOutlined, PauseOutlined, ReloadOutlined, ArrowLeftOutlined, ArrowRightOutlined,
  EditOutlined, CameraOutlined, DeleteOutlined, ReadOutlined, SearchOutlined, BranchesOutlined,
  FullscreenOutlined, FullscreenExitOutlined,
  DownOutlined, StarFilled, EyeOutlined, EyeInvisibleOutlined, LogoutOutlined, UserOutlined,
} from '@ant-design/icons';

/** The one place that says which Ant Design icon stands for what in the app. */
export class AppIcons {
  static registry = {
    home: HomeOutlined,
    path: RocketOutlined,
    topics: AppstoreOutlined,
    revision: PlaySquareOutlined,
    plan: CalendarOutlined,
    practice: CodeOutlined,
    mock: FieldTimeOutlined,
    notes: BookOutlined,
    quiz: QuestionCircleOutlined,
    flashcards: CreditCardOutlined,
    course: VideoCameraOutlined,
    menu: MenuOutlined,
    back: LeftOutlined,
    play: CaretRightOutlined,
    lock: LockOutlined,
    check: CheckOutlined,
    close: CloseOutlined,
    warning: WarningOutlined,
    goal: AimOutlined,
    star: StarOutlined,
    camera: CameraOutlined,
    delete: DeleteOutlined,
    bookmark: StarOutlined,
    bookmarked: StarFilled,
    trophy: TrophyOutlined,
    pin: EnvironmentOutlined,
    search: SearchOutlined,
    idea: BulbOutlined,
    analogy: ExperimentOutlined,
    recipe: ProfileOutlined,
    trace: SearchOutlined,
    code: CodeOutlined,
    tip: StarOutlined,
    done: CheckCircleOutlined,
    down: DownOutlined,
    show: EyeOutlined,
    hide: EyeInvisibleOutlined,
    logout: LogoutOutlined,
    user: UserOutlined,
    pause: PauseOutlined,
    reset: ReloadOutlined,
    fullscreen: FullscreenOutlined,
    exitFullscreen: FullscreenExitOutlined,
    prev: ArrowLeftOutlined,
    next: ArrowRightOutlined,
    list: UnorderedListOutlined,
    notesEdit: EditOutlined,
    timer: ClockCircleOutlined,
    read: ReadOutlined,
  };

  /** One icon per DSA topic. */
  static topics = {
    time: ClockCircleOutlined,
    bits: NumberOutlined,
    arrays2d: TableOutlined,
    arraylist: UnorderedListOutlined,
    linkedlist: LinkOutlined,
    strings: FontSizeOutlined,
    sorting: SortAscendingOutlined,
    oops: BuildOutlined,
    stack: DatabaseOutlined,
    queue: SwapOutlined,
    trees: ApartmentOutlined,
    heap: RiseOutlined,
    graphs: ShareAltOutlined,
    advanced: BranchesOutlined,
    greedy: ThunderboltOutlined,
    recursion: RetweetOutlined,
    backtracking: RollbackOutlined,
    dp: DeploymentUnitOutlined,
  };

  static named(name) {
    return AppIcons.registry[name] || AppstoreOutlined;
  }

  static forTopic(id) {
    return AppIcons.topics[id] || AppstoreOutlined;
  }
}

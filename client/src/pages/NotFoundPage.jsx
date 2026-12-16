import { Link } from 'react-router-dom';
import { BasePage } from '../components/base/BasePage.jsx';
import { EmptyState } from '../components/common/EmptyState.jsx';

export class NotFoundPage extends BasePage {
  renderContent() {
    return (
      <EmptyState title="Page not found">
        <Link to="/">Back to the dashboard</Link>
      </EmptyState>
    );
  }
}

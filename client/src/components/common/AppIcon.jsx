import { Component } from 'react';
import { AppIcons } from '../../models/AppIcons.js';

/** An Ant Design icon by app name (<AppIcon name="home" />) or by topic id (<AppIcon topic="graphs" />). */
export class AppIcon extends Component {
  render() {
    const { name, topic, className = '', ...rest } = this.props;
    const Glyph = topic ? AppIcons.forTopic(topic) : AppIcons.named(name);
    return <Glyph className={`app-icon ${className}`} {...rest} />;
  }
}

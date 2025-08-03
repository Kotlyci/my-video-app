import React from 'react';
import moment from 'moment';

const DateTimePretty = (WrappedComponent) => {
  return class extends React.Component {
    getRelativeTime(dateString) {
      const date = moment(dateString);
      const now = moment();
      const diffMinutes = now.diff(date, 'minutes');
      const diffHours = now.diff(date, 'hours');
      const diffDays = now.diff(date, 'days');

      if (diffMinutes < 60) {
        return `${diffMinutes} минут назад`;
      } else if (diffHours < 24) {
        return `${diffHours} часов назад`;
      } else {
        return `${diffDays} дней назад`;
      }
    }

    render() {
      const { date } = this.props;
      const relativeTime = this.getRelativeTime(date);
      return <WrappedComponent {...this.props} relativeTime={relativeTime} />;
    }
  };
};

export default DateTimePretty;
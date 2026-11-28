import { SCHOOL_NAME } from './school.js';

export const DIKSHA_HOME = 'https://diksha.gov.in/';

const weeklyPlanner = [
  SCHOOL_NAME,
  'Weekly study planner',
  '',
  'Week of: ___________________',
  'My most important deadline: ___________________',
  '',
  'Choose one subject and one concrete goal for each study block.',
  'Day        | Subject       | Task or goal       | Done',
  'Monday     |               |                    | [ ]',
  'Tuesday    |               |                    | [ ]',
  'Wednesday  |               |                    | [ ]',
  'Thursday   |               |                    | [ ]',
  'Friday     |               |                    | [ ]',
  'Weekend    |               |                    | [ ]',
  '',
  'Questions to bring to class:',
  '__________________________________________________',
  '',
].join('\n');

export const STUDY_PLANNER = {
  href: 'data:text/plain;charset=utf-8,' + encodeURIComponent(weeklyPlanner),
  download: 'northstar-weekly-study-planner.txt',
};

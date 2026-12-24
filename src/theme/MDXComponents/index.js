import MDXComponents from '@theme-original/MDXComponents';
import Term from '@site/src/components/Term';
import QuickCheck from '@site/src/components/QuickCheck';
import ReadMore from '@site/src/components/ReadMore';
import LessonMeta from '@site/src/components/LessonMeta';
import VideoFigure from '@site/src/components/VideoFigure';
import FigCaption from '@site/src/components/FigCaption';
import ChapterNav from '@site/src/components/ChapterNav';
import LinkCard from '@site/src/components/LinkCard';
import Table from './Table';

export default {
  ...MDXComponents,
  table: Table,
  Term,
  QuickCheck,
  ReadMore,
  LessonMeta,
  VideoFigure,
  FigCaption,
  ChapterNav,
  LinkCard,
};

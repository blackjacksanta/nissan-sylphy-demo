export interface ScrollTimelineState {
  /** Normalized scroll progress across the 8-chapter pinned stage [0..1] */
  progress: number;
  /** Active chapter index [0..7] */
  chapterIndex: number;
  /** Normalized explode factor [0..1] */
  explode: number;
  /** Airflow streamline visibility [0..1] */
  airflow: number;
  /** Normalized pointer coordinates [-1..1] */
  pointerX: number;
  pointerY: number;
}

export const scrollState: ScrollTimelineState = {
  progress: 0,
  chapterIndex: 0,
  explode: 0,
  airflow: 0,
  pointerX: 0,
  pointerY: 0,
};

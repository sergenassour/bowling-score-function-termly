export const fixtures = {
  gutter: { data: Array.from({ length: 10 }, () => [0, 0]), score: 0 },

  allOnes: { data: Array.from({ length: 10 }, () => [1, 1]), score: 20 },

  allSpares5: {
    data: [...Array(9).fill([5, 5]), [5, 5, 5]],
    score: 150
  },

  perfect: {
    data: [
      [10], [10], [10], [10], [10],
      [10], [10], [10], [10], [10, 10, 10]
    ],
    score: 300
  },

  classic133: {
    data: [
      [1, 4], [4, 5], [6, 4], [5, 5], [10],
      [0, 1], [7, 3], [6, 4], [10], [2, 8, 6]
    ],
    score: 133
  },

  partial: {
    data: [[5, 3], [10], [4, 6]],
    score: 38
  }
};

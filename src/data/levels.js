import { checkArrowEscape, linesIntersect, getArrowSegments } from '../utils/puzzleEngine.js';
import { solve, solveWithBreakables } from '../utils/solver.js';

// Pre-generated, mathematically verified 100% solvable Main Levels (1 to 100)
// 10x Difficulty Ramp up to 24 arrows, with Breakable Barrier Gates on Lv.50+ and 360-deg Rotatable Deflectors on Lv.75+
export const ALL_100_LEVELS = [
  {
    "id": 1,
    "name": "First Escape",
    "walls": [
      {
        "id": "w1",
        "x1": 140,
        "y1": 150,
        "x2": 240,
        "y2": 150
      },
      {
        "id": "w2",
        "x1": 140,
        "y1": 150,
        "x2": 140,
        "y2": 250
      },
      {
        "id": "w3",
        "x1": 140,
        "y1": 250,
        "x2": 240,
        "y2": 250
      }
    ],
    "arrows": [
      {
        "id": "a1",
        "type": "straight",
        "startX": 180,
        "startY": 185,
        "endX": 235,
        "endY": 185,
        "dir": "right"
      },
      {
        "id": "a2",
        "type": "straight",
        "startX": 180,
        "startY": 220,
        "endX": 235,
        "endY": 220,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 2,
    "name": "Clear the Road",
    "walls": [
      {
        "id": "w1",
        "x1": 140,
        "y1": 140,
        "x2": 260,
        "y2": 140
      },
      {
        "id": "w2",
        "x1": 140,
        "y1": 140,
        "x2": 140,
        "y2": 260
      },
      {
        "id": "w3",
        "x1": 140,
        "y1": 260,
        "x2": 260,
        "y2": 260
      }
    ],
    "arrows": [
      {
        "id": "a1",
        "type": "straight",
        "startX": 215,
        "startY": 185,
        "endX": 255,
        "endY": 185,
        "dir": "right"
      },
      {
        "id": "a2",
        "type": "straight",
        "startX": 160,
        "startY": 185,
        "endX": 200,
        "endY": 185,
        "dir": "right"
      },
      {
        "id": "a3",
        "type": "straight",
        "startX": 180,
        "startY": 225,
        "endX": 245,
        "endY": 225,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 3,
    "name": "The Box Escape",
    "walls": [
      {
        "id": "w1",
        "x1": 160,
        "y1": 150,
        "x2": 250,
        "y2": 150
      },
      {
        "id": "w2",
        "x1": 250,
        "y1": 150,
        "x2": 250,
        "y2": 225
      },
      {
        "id": "w3",
        "x1": 250,
        "y1": 255,
        "x2": 250,
        "y2": 270
      },
      {
        "id": "w4",
        "x1": 160,
        "y1": 270,
        "x2": 190,
        "y2": 270
      },
      {
        "id": "w5",
        "x1": 220,
        "y1": 270,
        "x2": 250,
        "y2": 270
      },
      {
        "id": "w6",
        "x1": 160,
        "y1": 150,
        "x2": 160,
        "y2": 195
      },
      {
        "id": "w7",
        "x1": 160,
        "y1": 235,
        "x2": 160,
        "y2": 270
      }
    ],
    "arrows": [
      {
        "id": "a1",
        "type": "bent",
        "points": [
          {
            "x": 150,
            "y": 215
          },
          {
            "x": 130,
            "y": 215
          },
          {
            "x": 130,
            "y": 160
          }
        ],
        "dir": "up"
      },
      {
        "id": "a2",
        "type": "straight",
        "startX": 135,
        "startY": 235,
        "endX": 135,
        "endY": 265,
        "dir": "down"
      },
      {
        "id": "a3",
        "type": "straight",
        "startX": 275,
        "startY": 265,
        "endX": 275,
        "endY": 160,
        "dir": "up"
      },
      {
        "id": "a4",
        "type": "straight",
        "startX": 205,
        "startY": 170,
        "endX": 205,
        "endY": 215,
        "dir": "down"
      },
      {
        "id": "a5",
        "type": "straight",
        "startX": 180,
        "startY": 240,
        "endX": 235,
        "endY": 240,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 4,
    "name": "Dual Exit",
    "walls": [
      {
        "id": "w1",
        "x1": 130,
        "y1": 140,
        "x2": 270,
        "y2": 140
      },
      {
        "id": "w2",
        "x1": 130,
        "y1": 260,
        "x2": 270,
        "y2": 260
      },
      {
        "id": "w3",
        "x1": 130,
        "y1": 140,
        "x2": 130,
        "y2": 190
      },
      {
        "id": "w4",
        "x1": 130,
        "y1": 220,
        "x2": 130,
        "y2": 260
      }
    ],
    "arrows": [
      {
        "id": "a1",
        "type": "straight",
        "startX": 200,
        "startY": 205,
        "endX": 140,
        "endY": 205,
        "dir": "left"
      },
      {
        "id": "a2",
        "type": "straight",
        "startX": 180,
        "startY": 170,
        "endX": 245,
        "endY": 170,
        "dir": "right"
      },
      {
        "id": "a3",
        "type": "straight",
        "startX": 180,
        "startY": 235,
        "endX": 245,
        "endY": 235,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 5,
    "name": "Corner Trap",
    "walls": [
      {
        "id": "w1",
        "x1": 140,
        "y1": 140,
        "x2": 260,
        "y2": 140
      },
      {
        "id": "w2",
        "x1": 260,
        "y1": 140,
        "x2": 260,
        "y2": 260
      },
      {
        "id": "w3",
        "x1": 140,
        "y1": 260,
        "x2": 260,
        "y2": 260
      }
    ],
    "arrows": [
      {
        "id": "a1",
        "type": "straight",
        "startX": 210,
        "startY": 175,
        "endX": 155,
        "endY": 175,
        "dir": "left"
      },
      {
        "id": "a2",
        "type": "straight",
        "startX": 210,
        "startY": 225,
        "endX": 155,
        "endY": 225,
        "dir": "left"
      },
      {
        "id": "a3",
        "type": "bent",
        "points": [
          {
            "x": 235,
            "y": 245
          },
          {
            "x": 235,
            "y": 155
          },
          {
            "x": 155,
            "y": 155
          }
        ],
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 6,
    "name": "Labyrinth 6",
    "walls": [
      {
        "id": "w_t1_6",
        "x1": 66,
        "y1": 84,
        "x2": 178,
        "y2": 84
      },
      {
        "id": "w_t2_6",
        "x1": 214,
        "y1": 84,
        "x2": 323,
        "y2": 84
      },
      {
        "id": "w_b1_6",
        "x1": 66,
        "y1": 326,
        "x2": 170,
        "y2": 326
      },
      {
        "id": "w_b2_6",
        "x1": 206,
        "y1": 326,
        "x2": 323,
        "y2": 326
      },
      {
        "id": "w_l1_6",
        "x1": 66,
        "y1": 84,
        "x2": 66,
        "y2": 174
      },
      {
        "id": "w_l2_6",
        "x1": 66,
        "y1": 210,
        "x2": 66,
        "y2": 326
      },
      {
        "id": "w_r1_6",
        "x1": 323,
        "y1": 84,
        "x2": 323,
        "y2": 177
      },
      {
        "id": "w_r2_6",
        "x1": 323,
        "y1": 213,
        "x2": 323,
        "y2": 326
      },
      {
        "id": "iw1_6",
        "x1": 106,
        "y1": 134,
        "x2": 156,
        "y2": 134
      },
      {
        "id": "iw2_6",
        "x1": 233,
        "y1": 276,
        "x2": 283,
        "y2": 276
      }
    ],
    "arrows": [
      {
        "id": "arr_6_1",
        "type": "straight",
        "startX": 60,
        "startY": 72,
        "endX": 84,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_6_2",
        "type": "straight",
        "startX": 180,
        "startY": 226,
        "endX": 180,
        "endY": 250,
        "dir": "down"
      },
      {
        "id": "arr_6_3",
        "type": "straight",
        "startX": 322,
        "startY": 200,
        "endX": 298,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_6_4",
        "type": "straight",
        "startX": 200,
        "startY": 340,
        "endX": 200,
        "endY": 316,
        "dir": "up"
      },
      {
        "id": "arr_6_5",
        "type": "straight",
        "startX": 180,
        "startY": 96,
        "endX": 180,
        "endY": 120,
        "dir": "down"
      },
      {
        "id": "arr_6_6",
        "type": "straight",
        "startX": 250,
        "startY": 200,
        "endX": 226,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_6_7",
        "type": "straight",
        "startX": 200,
        "startY": 268,
        "endX": 200,
        "endY": 244,
        "dir": "up"
      },
      {
        "id": "arr_6_8",
        "type": "straight",
        "startX": 298,
        "startY": 72,
        "endX": 322,
        "endY": 72,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 7,
    "name": "Labyrinth 7",
    "walls": [
      {
        "id": "w_t1_7",
        "x1": 72,
        "y1": 77,
        "x2": 183,
        "y2": 77
      },
      {
        "id": "w_t2_7",
        "x1": 219,
        "y1": 77,
        "x2": 329,
        "y2": 77
      },
      {
        "id": "w_b1_7",
        "x1": 72,
        "y1": 333,
        "x2": 180,
        "y2": 333
      },
      {
        "id": "w_b2_7",
        "x1": 216,
        "y1": 333,
        "x2": 329,
        "y2": 333
      },
      {
        "id": "w_l1_7",
        "x1": 72,
        "y1": 77,
        "x2": 72,
        "y2": 176
      },
      {
        "id": "w_l2_7",
        "x1": 72,
        "y1": 212,
        "x2": 72,
        "y2": 333
      },
      {
        "id": "w_r1_7",
        "x1": 329,
        "y1": 77,
        "x2": 329,
        "y2": 188
      },
      {
        "id": "w_r2_7",
        "x1": 329,
        "y1": 224,
        "x2": 329,
        "y2": 333
      },
      {
        "id": "iw1_7",
        "x1": 112,
        "y1": 127,
        "x2": 162,
        "y2": 127
      },
      {
        "id": "iw2_7",
        "x1": 239,
        "y1": 283,
        "x2": 289,
        "y2": 283
      }
    ],
    "arrows": [
      {
        "id": "arr_7_1",
        "type": "straight",
        "startX": 200,
        "startY": 60,
        "endX": 200,
        "endY": 84,
        "dir": "down"
      },
      {
        "id": "arr_7_2",
        "type": "straight",
        "startX": 304,
        "startY": 200,
        "endX": 280,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_7_3",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_7_4",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_7_5",
        "type": "straight",
        "startX": 200,
        "startY": 208,
        "endX": 200,
        "endY": 232,
        "dir": "down"
      },
      {
        "id": "arr_7_6",
        "type": "straight",
        "startX": 200,
        "startY": 168,
        "endX": 200,
        "endY": 192,
        "dir": "down"
      },
      {
        "id": "arr_7_7",
        "type": "straight",
        "startX": 200,
        "startY": 280,
        "endX": 200,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_7_8",
        "type": "straight",
        "startX": 200,
        "startY": 114,
        "endX": 200,
        "endY": 138,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 8,
    "name": "Labyrinth 8",
    "walls": [
      {
        "id": "w_t1_8",
        "x1": 77,
        "y1": 70,
        "x2": 177,
        "y2": 70
      },
      {
        "id": "w_t2_8",
        "x1": 213,
        "y1": 70,
        "x2": 316,
        "y2": 70
      },
      {
        "id": "w_b1_8",
        "x1": 77,
        "y1": 320,
        "x2": 180,
        "y2": 320
      },
      {
        "id": "w_b2_8",
        "x1": 216,
        "y1": 320,
        "x2": 316,
        "y2": 320
      },
      {
        "id": "w_l1_8",
        "x1": 77,
        "y1": 70,
        "x2": 77,
        "y2": 167
      },
      {
        "id": "w_l2_8",
        "x1": 77,
        "y1": 203,
        "x2": 77,
        "y2": 320
      },
      {
        "id": "w_r1_8",
        "x1": 316,
        "y1": 70,
        "x2": 316,
        "y2": 164
      },
      {
        "id": "w_r2_8",
        "x1": 316,
        "y1": 200,
        "x2": 316,
        "y2": 320
      },
      {
        "id": "iw1_8",
        "x1": 117,
        "y1": 120,
        "x2": 167,
        "y2": 120
      },
      {
        "id": "iw2_8",
        "x1": 226,
        "y1": 270,
        "x2": 276,
        "y2": 270
      }
    ],
    "arrows": [
      {
        "id": "arr_8_1",
        "type": "straight",
        "startX": 168,
        "startY": 180,
        "endX": 192,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_8_2",
        "type": "straight",
        "startX": 60,
        "startY": 180,
        "endX": 84,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_8_3",
        "type": "straight",
        "startX": 200,
        "startY": 232,
        "endX": 200,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_8_4",
        "type": "straight",
        "startX": 328,
        "startY": 174,
        "endX": 328,
        "endY": 150,
        "dir": "up"
      },
      {
        "id": "arr_8_5",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_8_6",
        "type": "straight",
        "startX": 328,
        "startY": 244,
        "endX": 328,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_8_7",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_8_8",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 9,
    "name": "Labyrinth 9",
    "walls": [
      {
        "id": "w_t1_9",
        "x1": 82,
        "y1": 83,
        "x2": 182,
        "y2": 83
      },
      {
        "id": "w_t2_9",
        "x1": 218,
        "y1": 83,
        "x2": 323,
        "y2": 83
      },
      {
        "id": "w_b1_9",
        "x1": 82,
        "y1": 328,
        "x2": 191,
        "y2": 328
      },
      {
        "id": "w_b2_9",
        "x1": 227,
        "y1": 328,
        "x2": 323,
        "y2": 328
      },
      {
        "id": "w_l1_9",
        "x1": 82,
        "y1": 83,
        "x2": 82,
        "y2": 178
      },
      {
        "id": "w_l2_9",
        "x1": 82,
        "y1": 214,
        "x2": 82,
        "y2": 328
      },
      {
        "id": "w_r1_9",
        "x1": 323,
        "y1": 83,
        "x2": 323,
        "y2": 185
      },
      {
        "id": "w_r2_9",
        "x1": 323,
        "y1": 221,
        "x2": 323,
        "y2": 328
      },
      {
        "id": "iw1_9",
        "x1": 157,
        "y1": 160,
        "x2": 247,
        "y2": 160
      },
      {
        "id": "iw2_9",
        "x1": 247,
        "y1": 160,
        "x2": 247,
        "y2": 250
      },
      {
        "id": "iw3_9",
        "x1": 157,
        "y1": 250,
        "x2": 247,
        "y2": 250
      }
    ],
    "arrows": [
      {
        "id": "arr_9_1",
        "type": "straight",
        "startX": 72,
        "startY": 286,
        "endX": 72,
        "endY": 262,
        "dir": "up"
      },
      {
        "id": "arr_9_2",
        "type": "straight",
        "startX": 188,
        "startY": 72,
        "endX": 212,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_9_3",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_9_4",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_9_5",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_9_6",
        "type": "straight",
        "startX": 120,
        "startY": 72,
        "endX": 96,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_9_7",
        "type": "straight",
        "startX": 262,
        "startY": 72,
        "endX": 286,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_9_8",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_9_9",
        "type": "straight",
        "startX": 232,
        "startY": 200,
        "endX": 208,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 10,
    "name": "Labyrinth 10",
    "walls": [
      {
        "id": "w_t1_10",
        "x1": 67,
        "y1": 76,
        "x2": 176,
        "y2": 76
      },
      {
        "id": "w_t2_10",
        "x1": 212,
        "y1": 76,
        "x2": 329,
        "y2": 76
      },
      {
        "id": "w_b1_10",
        "x1": 67,
        "y1": 335,
        "x2": 191,
        "y2": 335
      },
      {
        "id": "w_b2_10",
        "x1": 227,
        "y1": 335,
        "x2": 329,
        "y2": 335
      },
      {
        "id": "w_l1_10",
        "x1": 67,
        "y1": 76,
        "x2": 67,
        "y2": 180
      },
      {
        "id": "w_l2_10",
        "x1": 67,
        "y1": 216,
        "x2": 67,
        "y2": 335
      },
      {
        "id": "w_r1_10",
        "x1": 329,
        "y1": 76,
        "x2": 329,
        "y2": 197
      },
      {
        "id": "w_r2_10",
        "x1": 329,
        "y1": 233,
        "x2": 329,
        "y2": 335
      },
      {
        "id": "iw1_10",
        "x1": 153,
        "y1": 160,
        "x2": 243,
        "y2": 160
      },
      {
        "id": "iw2_10",
        "x1": 243,
        "y1": 160,
        "x2": 243,
        "y2": 250
      },
      {
        "id": "iw3_10",
        "x1": 153,
        "y1": 250,
        "x2": 243,
        "y2": 250
      }
    ],
    "arrows": [
      {
        "id": "arr_10_1",
        "type": "straight",
        "startX": 200,
        "startY": 138,
        "endX": 200,
        "endY": 114,
        "dir": "up"
      },
      {
        "id": "arr_10_2",
        "type": "straight",
        "startX": 232,
        "startY": 200,
        "endX": 208,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_10_3",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_10_4",
        "type": "straight",
        "startX": 316,
        "startY": 220,
        "endX": 340,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_10_5",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_10_6",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_10_7",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_10_8",
        "type": "straight",
        "startX": 180,
        "startY": 84,
        "endX": 180,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_10_9",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 11,
    "name": "Labyrinth 11",
    "walls": [
      {
        "id": "w_t1_11",
        "x1": 73,
        "y1": 69,
        "x2": 171,
        "y2": 69
      },
      {
        "id": "w_t2_11",
        "x1": 207,
        "y1": 69,
        "x2": 316,
        "y2": 69
      },
      {
        "id": "w_b1_11",
        "x1": 73,
        "y1": 322,
        "x2": 165,
        "y2": 322
      },
      {
        "id": "w_b2_11",
        "x1": 201,
        "y1": 322,
        "x2": 316,
        "y2": 322
      },
      {
        "id": "w_l1_11",
        "x1": 73,
        "y1": 69,
        "x2": 73,
        "y2": 171
      },
      {
        "id": "w_l2_11",
        "x1": 73,
        "y1": 207,
        "x2": 73,
        "y2": 322
      },
      {
        "id": "w_r1_11",
        "x1": 316,
        "y1": 69,
        "x2": 316,
        "y2": 172
      },
      {
        "id": "w_r2_11",
        "x1": 316,
        "y1": 208,
        "x2": 316,
        "y2": 322
      },
      {
        "id": "iw1_11",
        "x1": 149,
        "y1": 150,
        "x2": 239,
        "y2": 150
      },
      {
        "id": "iw2_11",
        "x1": 239,
        "y1": 150,
        "x2": 239,
        "y2": 240
      },
      {
        "id": "iw3_11",
        "x1": 149,
        "y1": 240,
        "x2": 239,
        "y2": 240
      }
    ],
    "arrows": [
      {
        "id": "arr_11_1",
        "type": "straight",
        "startX": 328,
        "startY": 78,
        "endX": 328,
        "endY": 102,
        "dir": "down"
      },
      {
        "id": "arr_11_2",
        "type": "straight",
        "startX": 180,
        "startY": 280,
        "endX": 180,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_11_3",
        "type": "straight",
        "startX": 328,
        "startY": 298,
        "endX": 328,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_11_4",
        "type": "straight",
        "startX": 328,
        "startY": 188,
        "endX": 328,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_11_5",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_11_6",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_11_7",
        "type": "straight",
        "startX": 328,
        "startY": 244,
        "endX": 328,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_11_8",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_11_9",
        "type": "straight",
        "startX": 328,
        "startY": 132,
        "endX": 328,
        "endY": 156,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 12,
    "name": "Labyrinth 12",
    "walls": [
      {
        "id": "w_t1_12",
        "x1": 78,
        "y1": 82,
        "x2": 175,
        "y2": 82
      },
      {
        "id": "w_t2_12",
        "x1": 211,
        "y1": 82,
        "x2": 323,
        "y2": 82
      },
      {
        "id": "w_b1_12",
        "x1": 78,
        "y1": 329,
        "x2": 176,
        "y2": 329
      },
      {
        "id": "w_b2_12",
        "x1": 212,
        "y1": 329,
        "x2": 323,
        "y2": 329
      },
      {
        "id": "w_l1_12",
        "x1": 78,
        "y1": 82,
        "x2": 78,
        "y2": 182
      },
      {
        "id": "w_l2_12",
        "x1": 78,
        "y1": 218,
        "x2": 78,
        "y2": 329
      },
      {
        "id": "w_r1_12",
        "x1": 323,
        "y1": 82,
        "x2": 323,
        "y2": 194
      },
      {
        "id": "w_r2_12",
        "x1": 323,
        "y1": 230,
        "x2": 323,
        "y2": 329
      },
      {
        "id": "iw1_12",
        "x1": 108,
        "y1": 137,
        "x2": 258,
        "y2": 137
      },
      {
        "id": "iw2_12",
        "x1": 143,
        "y1": 274,
        "x2": 293,
        "y2": 274
      }
    ],
    "arrows": [
      {
        "id": "arr_12_1",
        "type": "straight",
        "startX": 96,
        "startY": 220,
        "endX": 120,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_12_2",
        "type": "straight",
        "startX": 226,
        "startY": 220,
        "endX": 250,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_12_3",
        "type": "straight",
        "startX": 174,
        "startY": 72,
        "endX": 150,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_12_4",
        "type": "straight",
        "startX": 168,
        "startY": 220,
        "endX": 192,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_12_5",
        "type": "straight",
        "startX": 200,
        "startY": 102,
        "endX": 200,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_12_6",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_12_7",
        "type": "straight",
        "startX": 286,
        "startY": 72,
        "endX": 262,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_12_8",
        "type": "straight",
        "startX": 268,
        "startY": 200,
        "endX": 244,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_12_9",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_12_10",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 13,
    "name": "Labyrinth 13",
    "walls": [
      {
        "id": "w_t1_13",
        "x1": 83,
        "y1": 75,
        "x2": 180,
        "y2": 75
      },
      {
        "id": "w_t2_13",
        "x1": 216,
        "y1": 75,
        "x2": 330,
        "y2": 75
      },
      {
        "id": "w_b1_13",
        "x1": 83,
        "y1": 316,
        "x2": 186,
        "y2": 316
      },
      {
        "id": "w_b2_13",
        "x1": 222,
        "y1": 316,
        "x2": 330,
        "y2": 316
      },
      {
        "id": "w_l1_13",
        "x1": 83,
        "y1": 75,
        "x2": 83,
        "y2": 174
      },
      {
        "id": "w_l2_13",
        "x1": 83,
        "y1": 210,
        "x2": 83,
        "y2": 316
      },
      {
        "id": "w_r1_13",
        "x1": 330,
        "y1": 75,
        "x2": 330,
        "y2": 169
      },
      {
        "id": "w_r2_13",
        "x1": 330,
        "y1": 205,
        "x2": 330,
        "y2": 316
      },
      {
        "id": "iw1_13",
        "x1": 113,
        "y1": 130,
        "x2": 265,
        "y2": 130
      },
      {
        "id": "iw2_13",
        "x1": 148,
        "y1": 261,
        "x2": 300,
        "y2": 261
      }
    ],
    "arrows": [
      {
        "id": "arr_13_1",
        "type": "straight",
        "startX": 72,
        "startY": 208,
        "endX": 72,
        "endY": 232,
        "dir": "down"
      },
      {
        "id": "arr_13_2",
        "type": "straight",
        "startX": 72,
        "startY": 114,
        "endX": 72,
        "endY": 138,
        "dir": "down"
      },
      {
        "id": "arr_13_3",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_13_4",
        "type": "straight",
        "startX": 72,
        "startY": 262,
        "endX": 72,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_13_5",
        "type": "straight",
        "startX": 72,
        "startY": 60,
        "endX": 72,
        "endY": 84,
        "dir": "down"
      },
      {
        "id": "arr_13_6",
        "type": "straight",
        "startX": 250,
        "startY": 200,
        "endX": 226,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_13_7",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_13_8",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_13_9",
        "type": "straight",
        "startX": 114,
        "startY": 328,
        "endX": 138,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_13_10",
        "type": "straight",
        "startX": 150,
        "startY": 180,
        "endX": 174,
        "endY": 180,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 14,
    "name": "Labyrinth 14",
    "walls": [
      {
        "id": "w_t1_14",
        "x1": 68,
        "y1": 68,
        "x2": 165,
        "y2": 68
      },
      {
        "id": "w_t2_14",
        "x1": 201,
        "y1": 68,
        "x2": 316,
        "y2": 68
      },
      {
        "id": "w_b1_14",
        "x1": 68,
        "y1": 323,
        "x2": 176,
        "y2": 323
      },
      {
        "id": "w_b2_14",
        "x1": 212,
        "y1": 323,
        "x2": 316,
        "y2": 323
      },
      {
        "id": "w_l1_14",
        "x1": 68,
        "y1": 68,
        "x2": 68,
        "y2": 175
      },
      {
        "id": "w_l2_14",
        "x1": 68,
        "y1": 211,
        "x2": 68,
        "y2": 323
      },
      {
        "id": "w_r1_14",
        "x1": 316,
        "y1": 68,
        "x2": 316,
        "y2": 181
      },
      {
        "id": "w_r2_14",
        "x1": 316,
        "y1": 217,
        "x2": 316,
        "y2": 323
      },
      {
        "id": "iw1_14",
        "x1": 98,
        "y1": 123,
        "x2": 251,
        "y2": 123
      },
      {
        "id": "iw2_14",
        "x1": 133,
        "y1": 268,
        "x2": 286,
        "y2": 268
      }
    ],
    "arrows": [
      {
        "id": "arr_14_1",
        "type": "straight",
        "startX": 328,
        "startY": 174,
        "endX": 328,
        "endY": 150,
        "dir": "up"
      },
      {
        "id": "arr_14_2",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_14_3",
        "type": "straight",
        "startX": 212,
        "startY": 200,
        "endX": 188,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_14_4",
        "type": "straight",
        "startX": 244,
        "startY": 200,
        "endX": 268,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_14_5",
        "type": "straight",
        "startX": 328,
        "startY": 298,
        "endX": 328,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_14_6",
        "type": "straight",
        "startX": 328,
        "startY": 286,
        "endX": 328,
        "endY": 262,
        "dir": "up"
      },
      {
        "id": "arr_14_7",
        "type": "straight",
        "startX": 200,
        "startY": 280,
        "endX": 200,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_14_8",
        "type": "straight",
        "startX": 298,
        "startY": 200,
        "endX": 322,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_14_9",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_14_10",
        "type": "straight",
        "startX": 328,
        "startY": 102,
        "endX": 328,
        "endY": 78,
        "dir": "up"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 15,
    "name": "Labyrinth 15",
    "walls": [
      {
        "id": "w_t1_15",
        "x1": 74,
        "y1": 81,
        "x2": 169,
        "y2": 81
      },
      {
        "id": "w_t2_15",
        "x1": 205,
        "y1": 81,
        "x2": 323,
        "y2": 81
      },
      {
        "id": "w_b1_15",
        "x1": 74,
        "y1": 330,
        "x2": 187,
        "y2": 330
      },
      {
        "id": "w_b2_15",
        "x1": 223,
        "y1": 330,
        "x2": 323,
        "y2": 330
      },
      {
        "id": "w_l1_15",
        "x1": 74,
        "y1": 81,
        "x2": 74,
        "y2": 186
      },
      {
        "id": "w_l2_15",
        "x1": 74,
        "y1": 222,
        "x2": 74,
        "y2": 330
      },
      {
        "id": "w_r1_15",
        "x1": 323,
        "y1": 81,
        "x2": 323,
        "y2": 176
      },
      {
        "id": "w_r2_15",
        "x1": 323,
        "y1": 212,
        "x2": 323,
        "y2": 330
      },
      {
        "id": "iw1_15",
        "x1": 104,
        "y1": 136,
        "x2": 258,
        "y2": 136
      },
      {
        "id": "iw2_15",
        "x1": 139,
        "y1": 275,
        "x2": 293,
        "y2": 275
      }
    ],
    "arrows": [
      {
        "id": "arr_15_1",
        "type": "straight",
        "startX": 304,
        "startY": 200,
        "endX": 280,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_15_2",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_15_3",
        "type": "straight",
        "startX": 156,
        "startY": 200,
        "endX": 132,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_15_4",
        "type": "straight",
        "startX": 250,
        "startY": 200,
        "endX": 226,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_15_5",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_15_6",
        "type": "straight",
        "startX": 212,
        "startY": 200,
        "endX": 188,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_15_7",
        "type": "straight",
        "startX": 180,
        "startY": 102,
        "endX": 180,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_15_8",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_15_9",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_15_10",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_15_11",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 16,
    "name": "Labyrinth 16",
    "walls": [
      {
        "id": "w_t1_16",
        "x1": 79,
        "y1": 74,
        "x2": 174,
        "y2": 74
      },
      {
        "id": "w_t2_16",
        "x1": 210,
        "y1": 74,
        "x2": 330,
        "y2": 74
      },
      {
        "id": "w_b1_16",
        "x1": 79,
        "y1": 317,
        "x2": 197,
        "y2": 317
      },
      {
        "id": "w_b2_16",
        "x1": 233,
        "y1": 317,
        "x2": 330,
        "y2": 317
      },
      {
        "id": "w_l1_16",
        "x1": 79,
        "y1": 74,
        "x2": 79,
        "y2": 178
      },
      {
        "id": "w_l2_16",
        "x1": 79,
        "y1": 214,
        "x2": 79,
        "y2": 317
      },
      {
        "id": "w_r1_16",
        "x1": 330,
        "y1": 74,
        "x2": 330,
        "y2": 178
      },
      {
        "id": "w_r2_16",
        "x1": 330,
        "y1": 214,
        "x2": 330,
        "y2": 317
      },
      {
        "id": "iw1_16",
        "x1": 159,
        "y1": 109,
        "x2": 159,
        "y2": 282
      },
      {
        "id": "iw2_16",
        "x1": 249,
        "y1": 109,
        "x2": 249,
        "y2": 282
      }
    ],
    "arrows": [
      {
        "id": "arr_16_1",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 156
          },
          {
            "x": 200,
            "y": 156
          },
          {
            "x": 200,
            "y": 132
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_16_2",
        "type": "straight",
        "startX": 200,
        "startY": 212,
        "endX": 200,
        "endY": 188,
        "dir": "up"
      },
      {
        "id": "arr_16_3",
        "type": "straight",
        "startX": 262,
        "startY": 200,
        "endX": 286,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_16_4",
        "type": "straight",
        "startX": 72,
        "startY": 316,
        "endX": 72,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_16_5",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 316
          },
          {
            "x": 220,
            "y": 316
          },
          {
            "x": 220,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_16_6",
        "type": "straight",
        "startX": 262,
        "startY": 328,
        "endX": 286,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_16_7",
        "type": "straight",
        "startX": 180,
        "startY": 84,
        "endX": 180,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_16_8",
        "type": "straight",
        "startX": 200,
        "startY": 304,
        "endX": 200,
        "endY": 280,
        "dir": "up"
      },
      {
        "id": "arr_16_9",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_16_10",
        "type": "straight",
        "startX": 78,
        "startY": 328,
        "endX": 102,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_16_11",
        "type": "straight",
        "startX": 220,
        "startY": 150,
        "endX": 220,
        "endY": 174,
        "dir": "down"
      },
      {
        "id": "arr_16_12",
        "type": "straight",
        "startX": 132,
        "startY": 328,
        "endX": 156,
        "endY": 328,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 17,
    "name": "Labyrinth 17",
    "walls": [
      {
        "id": "w_t1_17",
        "x1": 84,
        "y1": 67,
        "x2": 194,
        "y2": 67
      },
      {
        "id": "w_t2_17",
        "x1": 230,
        "y1": 67,
        "x2": 316,
        "y2": 67
      },
      {
        "id": "w_b1_17",
        "x1": 84,
        "y1": 324,
        "x2": 171,
        "y2": 324
      },
      {
        "id": "w_b2_17",
        "x1": 207,
        "y1": 324,
        "x2": 316,
        "y2": 324
      },
      {
        "id": "w_l1_17",
        "x1": 84,
        "y1": 67,
        "x2": 84,
        "y2": 179
      },
      {
        "id": "w_l2_17",
        "x1": 84,
        "y1": 215,
        "x2": 84,
        "y2": 324
      },
      {
        "id": "w_r1_17",
        "x1": 316,
        "y1": 67,
        "x2": 316,
        "y2": 189
      },
      {
        "id": "w_r2_17",
        "x1": 316,
        "y1": 225,
        "x2": 316,
        "y2": 324
      },
      {
        "id": "iw1_17",
        "x1": 155,
        "y1": 102,
        "x2": 155,
        "y2": 289
      },
      {
        "id": "iw2_17",
        "x1": 245,
        "y1": 102,
        "x2": 245,
        "y2": 289
      }
    ],
    "arrows": [
      {
        "id": "arr_17_1",
        "type": "straight",
        "startX": 72,
        "startY": 268,
        "endX": 72,
        "endY": 244,
        "dir": "up"
      },
      {
        "id": "arr_17_2",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 102
          },
          {
            "x": 220,
            "y": 102
          },
          {
            "x": 220,
            "y": 78
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_17_3",
        "type": "straight",
        "startX": 220,
        "startY": 174,
        "endX": 220,
        "endY": 150,
        "dir": "up"
      },
      {
        "id": "arr_17_4",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 192
          },
          {
            "x": 72,
            "y": 192
          },
          {
            "x": 72,
            "y": 168
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_17_5",
        "type": "straight",
        "startX": 328,
        "startY": 232,
        "endX": 328,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_17_6",
        "type": "straight",
        "startX": 328,
        "startY": 244,
        "endX": 328,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_17_7",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 102
          },
          {
            "x": 72,
            "y": 102
          },
          {
            "x": 72,
            "y": 78
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_17_8",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_17_9",
        "type": "straight",
        "startX": 328,
        "startY": 156,
        "endX": 328,
        "endY": 132,
        "dir": "up"
      },
      {
        "id": "arr_17_10",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 286
          },
          {
            "x": 220,
            "y": 286
          },
          {
            "x": 220,
            "y": 262
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_17_11",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_17_12",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 18,
    "name": "Labyrinth 18",
    "walls": [
      {
        "id": "w_t1_18",
        "x1": 69,
        "y1": 80,
        "x2": 189,
        "y2": 80
      },
      {
        "id": "w_t2_18",
        "x1": 225,
        "y1": 80,
        "x2": 323,
        "y2": 80
      },
      {
        "id": "w_b1_18",
        "x1": 69,
        "y1": 331,
        "x2": 172,
        "y2": 331
      },
      {
        "id": "w_b2_18",
        "x1": 208,
        "y1": 331,
        "x2": 323,
        "y2": 331
      },
      {
        "id": "w_l1_18",
        "x1": 69,
        "y1": 80,
        "x2": 69,
        "y2": 190
      },
      {
        "id": "w_l2_18",
        "x1": 69,
        "y1": 226,
        "x2": 69,
        "y2": 331
      },
      {
        "id": "w_r1_18",
        "x1": 323,
        "y1": 80,
        "x2": 323,
        "y2": 185
      },
      {
        "id": "w_r2_18",
        "x1": 323,
        "y1": 221,
        "x2": 323,
        "y2": 331
      },
      {
        "id": "iw1_18",
        "x1": 151,
        "y1": 115,
        "x2": 151,
        "y2": 296
      },
      {
        "id": "iw2_18",
        "x1": 241,
        "y1": 115,
        "x2": 241,
        "y2": 296
      }
    ],
    "arrows": [
      {
        "id": "arr_18_1",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_18_2",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 316
          },
          {
            "x": 200,
            "y": 316
          },
          {
            "x": 200,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_18_3",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_18_4",
        "type": "straight",
        "startX": 262,
        "startY": 200,
        "endX": 286,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_18_5",
        "type": "straight",
        "startX": 200,
        "startY": 250,
        "endX": 200,
        "endY": 226,
        "dir": "up"
      },
      {
        "id": "arr_18_6",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_18_7",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_18_8",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_18_9",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_18_10",
        "type": "straight",
        "startX": 220,
        "startY": 84,
        "endX": 220,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_18_11",
        "type": "straight",
        "startX": 200,
        "startY": 304,
        "endX": 200,
        "endY": 280,
        "dir": "up"
      },
      {
        "id": "arr_18_12",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 19,
    "name": "Labyrinth 19",
    "walls": [
      {
        "id": "w_t1_19",
        "x1": 75,
        "y1": 74,
        "x2": 194,
        "y2": 74
      },
      {
        "id": "w_t2_19",
        "x1": 230,
        "y1": 74,
        "x2": 330,
        "y2": 74
      },
      {
        "id": "w_b1_19",
        "x1": 75,
        "y1": 319,
        "x2": 182,
        "y2": 319
      },
      {
        "id": "w_b2_19",
        "x1": 218,
        "y1": 319,
        "x2": 330,
        "y2": 319
      },
      {
        "id": "w_l1_19",
        "x1": 75,
        "y1": 74,
        "x2": 75,
        "y2": 183
      },
      {
        "id": "w_l2_19",
        "x1": 75,
        "y1": 219,
        "x2": 75,
        "y2": 319
      },
      {
        "id": "w_r1_19",
        "x1": 330,
        "y1": 74,
        "x2": 330,
        "y2": 187
      },
      {
        "id": "w_r2_19",
        "x1": 330,
        "y1": 223,
        "x2": 330,
        "y2": 319
      },
      {
        "id": "iw1_19",
        "x1": 157,
        "y1": 109,
        "x2": 157,
        "y2": 284
      },
      {
        "id": "iw2_19",
        "x1": 247,
        "y1": 109,
        "x2": 247,
        "y2": 284
      }
    ],
    "arrows": [
      {
        "id": "arr_19_1",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 286
          },
          {
            "x": 220,
            "y": 286
          },
          {
            "x": 220,
            "y": 262
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_19_2",
        "type": "straight",
        "startX": 220,
        "startY": 102,
        "endX": 220,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_19_3",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_19_4",
        "type": "straight",
        "startX": 220,
        "startY": 192,
        "endX": 220,
        "endY": 168,
        "dir": "up"
      },
      {
        "id": "arr_19_5",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_19_6",
        "type": "straight",
        "startX": 220,
        "startY": 232,
        "endX": 220,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_19_7",
        "type": "straight",
        "startX": 200,
        "startY": 280,
        "endX": 200,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_19_8",
        "type": "straight",
        "startX": 298,
        "startY": 200,
        "endX": 322,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_19_9",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_19_10",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_19_11",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 20,
    "name": "Labyrinth 20",
    "walls": [
      {
        "id": "w_t1_20",
        "x1": 80,
        "y1": 67,
        "x2": 188,
        "y2": 67
      },
      {
        "id": "w_t2_20",
        "x1": 224,
        "y1": 67,
        "x2": 316,
        "y2": 67
      },
      {
        "id": "w_b1_20",
        "x1": 80,
        "y1": 326,
        "x2": 182,
        "y2": 326
      },
      {
        "id": "w_b2_20",
        "x1": 218,
        "y1": 326,
        "x2": 316,
        "y2": 326
      },
      {
        "id": "w_l1_20",
        "x1": 80,
        "y1": 67,
        "x2": 80,
        "y2": 184
      },
      {
        "id": "w_l2_20",
        "x1": 80,
        "y1": 220,
        "x2": 80,
        "y2": 326
      },
      {
        "id": "w_r1_20",
        "x1": 316,
        "y1": 67,
        "x2": 316,
        "y2": 173
      },
      {
        "id": "w_r2_20",
        "x1": 316,
        "y1": 209,
        "x2": 316,
        "y2": 326
      },
      {
        "id": "iw1_20",
        "x1": 125,
        "y1": 196,
        "x2": 173,
        "y2": 196
      },
      {
        "id": "iw2_20",
        "x1": 223,
        "y1": 196,
        "x2": 271,
        "y2": 196
      },
      {
        "id": "iw3_20",
        "x1": 198,
        "y1": 112,
        "x2": 198,
        "y2": 171
      },
      {
        "id": "iw4_20",
        "x1": 198,
        "y1": 221,
        "x2": 198,
        "y2": 281
      }
    ],
    "arrows": [
      {
        "id": "arr_20_1",
        "type": "straight",
        "startX": 328,
        "startY": 212,
        "endX": 328,
        "endY": 188,
        "dir": "up"
      },
      {
        "id": "arr_20_2",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_20_3",
        "type": "straight",
        "startX": 328,
        "startY": 244,
        "endX": 328,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_20_4",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_20_5",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_20_6",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_20_7",
        "type": "straight",
        "startX": 72,
        "startY": 316,
        "endX": 72,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_20_8",
        "type": "straight",
        "startX": 328,
        "startY": 102,
        "endX": 328,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_20_9",
        "type": "straight",
        "startX": 220,
        "startY": 84,
        "endX": 220,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_20_10",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_20_11",
        "type": "straight",
        "startX": 328,
        "startY": 174,
        "endX": 328,
        "endY": 150,
        "dir": "up"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 21,
    "name": "Labyrinth 21",
    "walls": [
      {
        "id": "w_t1_21",
        "x1": 65,
        "y1": 80,
        "x2": 183,
        "y2": 80
      },
      {
        "id": "w_t2_21",
        "x1": 219,
        "y1": 80,
        "x2": 323,
        "y2": 80
      },
      {
        "id": "w_b1_21",
        "x1": 65,
        "y1": 333,
        "x2": 182,
        "y2": 333
      },
      {
        "id": "w_b2_21",
        "x1": 218,
        "y1": 333,
        "x2": 323,
        "y2": 333
      },
      {
        "id": "w_l1_21",
        "x1": 65,
        "y1": 80,
        "x2": 65,
        "y2": 195
      },
      {
        "id": "w_l2_21",
        "x1": 65,
        "y1": 231,
        "x2": 65,
        "y2": 333
      },
      {
        "id": "w_r1_21",
        "x1": 323,
        "y1": 80,
        "x2": 323,
        "y2": 194
      },
      {
        "id": "w_r2_21",
        "x1": 323,
        "y1": 230,
        "x2": 323,
        "y2": 333
      },
      {
        "id": "iw1_21",
        "x1": 110,
        "y1": 206,
        "x2": 169,
        "y2": 206
      },
      {
        "id": "iw2_21",
        "x1": 219,
        "y1": 206,
        "x2": 278,
        "y2": 206
      },
      {
        "id": "iw3_21",
        "x1": 194,
        "y1": 125,
        "x2": 194,
        "y2": 181
      },
      {
        "id": "iw4_21",
        "x1": 194,
        "y1": 231,
        "x2": 194,
        "y2": 288
      }
    ],
    "arrows": [
      {
        "id": "arr_21_1",
        "type": "straight",
        "startX": 286,
        "startY": 220,
        "endX": 262,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_21_2",
        "type": "straight",
        "startX": 200,
        "startY": 102,
        "endX": 200,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_21_3",
        "type": "straight",
        "startX": 138,
        "startY": 220,
        "endX": 114,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_21_4",
        "type": "straight",
        "startX": 232,
        "startY": 220,
        "endX": 208,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_21_5",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_21_6",
        "type": "straight",
        "startX": 192,
        "startY": 220,
        "endX": 168,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_21_7",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_21_8",
        "type": "straight",
        "startX": 200,
        "startY": 280,
        "endX": 200,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_21_9",
        "type": "straight",
        "startX": 316,
        "startY": 220,
        "endX": 340,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_21_10",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_21_11",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_21_12",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 22,
    "name": "Labyrinth 22",
    "walls": [
      {
        "id": "w_t1_22",
        "x1": 70,
        "y1": 73,
        "x2": 187,
        "y2": 73
      },
      {
        "id": "w_t2_22",
        "x1": 223,
        "y1": 73,
        "x2": 330,
        "y2": 73
      },
      {
        "id": "w_b1_22",
        "x1": 70,
        "y1": 320,
        "x2": 193,
        "y2": 320
      },
      {
        "id": "w_b2_22",
        "x1": 229,
        "y1": 320,
        "x2": 330,
        "y2": 320
      },
      {
        "id": "w_l1_22",
        "x1": 70,
        "y1": 73,
        "x2": 70,
        "y2": 187
      },
      {
        "id": "w_l2_22",
        "x1": 70,
        "y1": 223,
        "x2": 70,
        "y2": 320
      },
      {
        "id": "w_r1_22",
        "x1": 330,
        "y1": 73,
        "x2": 330,
        "y2": 169
      },
      {
        "id": "w_r2_22",
        "x1": 330,
        "y1": 205,
        "x2": 330,
        "y2": 320
      },
      {
        "id": "iw1_22",
        "x1": 115,
        "y1": 196,
        "x2": 175,
        "y2": 196
      },
      {
        "id": "iw2_22",
        "x1": 225,
        "y1": 196,
        "x2": 285,
        "y2": 196
      },
      {
        "id": "iw3_22",
        "x1": 200,
        "y1": 118,
        "x2": 200,
        "y2": 171
      },
      {
        "id": "iw4_22",
        "x1": 200,
        "y1": 221,
        "x2": 200,
        "y2": 275
      }
    ],
    "arrows": [
      {
        "id": "arr_22_1",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_22_2",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_22_3",
        "type": "straight",
        "startX": 298,
        "startY": 180,
        "endX": 322,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_22_4",
        "type": "straight",
        "startX": 188,
        "startY": 180,
        "endX": 212,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_22_5",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_22_6",
        "type": "straight",
        "startX": 244,
        "startY": 180,
        "endX": 268,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_22_7",
        "type": "straight",
        "startX": 220,
        "startY": 316,
        "endX": 220,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_22_8",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_22_9",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_22_10",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 23,
    "name": "Labyrinth 23",
    "walls": [
      {
        "id": "w_t1_23",
        "x1": 76,
        "y1": 66,
        "x2": 182,
        "y2": 66
      },
      {
        "id": "w_t2_23",
        "x1": 218,
        "y1": 66,
        "x2": 316,
        "y2": 66
      },
      {
        "id": "w_b1_23",
        "x1": 76,
        "y1": 327,
        "x2": 167,
        "y2": 327
      },
      {
        "id": "w_b2_23",
        "x1": 203,
        "y1": 327,
        "x2": 316,
        "y2": 327
      },
      {
        "id": "w_l1_23",
        "x1": 76,
        "y1": 66,
        "x2": 76,
        "y2": 188
      },
      {
        "id": "w_l2_23",
        "x1": 76,
        "y1": 224,
        "x2": 76,
        "y2": 327
      },
      {
        "id": "w_r1_23",
        "x1": 316,
        "y1": 66,
        "x2": 316,
        "y2": 181
      },
      {
        "id": "w_r2_23",
        "x1": 316,
        "y1": 217,
        "x2": 316,
        "y2": 327
      },
      {
        "id": "iw1_23",
        "x1": 121,
        "y1": 196,
        "x2": 171,
        "y2": 196
      },
      {
        "id": "iw2_23",
        "x1": 221,
        "y1": 196,
        "x2": 271,
        "y2": 196
      },
      {
        "id": "iw3_23",
        "x1": 196,
        "y1": 111,
        "x2": 196,
        "y2": 171
      },
      {
        "id": "iw4_23",
        "x1": 196,
        "y1": 221,
        "x2": 196,
        "y2": 282
      }
    ],
    "arrows": [
      {
        "id": "arr_23_1",
        "type": "straight",
        "startX": 328,
        "startY": 156,
        "endX": 328,
        "endY": 132,
        "dir": "up"
      },
      {
        "id": "arr_23_2",
        "type": "straight",
        "startX": 328,
        "startY": 188,
        "endX": 328,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_23_3",
        "type": "straight",
        "startX": 280,
        "startY": 200,
        "endX": 304,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_23_4",
        "type": "straight",
        "startX": 328,
        "startY": 226,
        "endX": 328,
        "endY": 250,
        "dir": "down"
      },
      {
        "id": "arr_23_5",
        "type": "straight",
        "startX": 180,
        "startY": 188,
        "endX": 180,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_23_6",
        "type": "straight",
        "startX": 200,
        "startY": 102,
        "endX": 200,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_23_7",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_23_8",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_23_9",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_23_10",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_23_11",
        "type": "straight",
        "startX": 180,
        "startY": 262,
        "endX": 180,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_23_12",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_23_13",
        "type": "straight",
        "startX": 328,
        "startY": 102,
        "endX": 328,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_23_14",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 24,
    "name": "Labyrinth 24",
    "walls": [
      {
        "id": "w_t1_24",
        "x1": 81,
        "y1": 79,
        "x2": 186,
        "y2": 79
      },
      {
        "id": "w_t2_24",
        "x1": 222,
        "y1": 79,
        "x2": 323,
        "y2": 79
      },
      {
        "id": "w_b1_24",
        "x1": 81,
        "y1": 334,
        "x2": 177,
        "y2": 334
      },
      {
        "id": "w_b2_24",
        "x1": 213,
        "y1": 334,
        "x2": 323,
        "y2": 334
      },
      {
        "id": "w_l1_24",
        "x1": 81,
        "y1": 79,
        "x2": 81,
        "y2": 199
      },
      {
        "id": "w_l2_24",
        "x1": 81,
        "y1": 235,
        "x2": 81,
        "y2": 334
      },
      {
        "id": "w_r1_24",
        "x1": 323,
        "y1": 79,
        "x2": 323,
        "y2": 176
      },
      {
        "id": "w_r2_24",
        "x1": 323,
        "y1": 212,
        "x2": 323,
        "y2": 334
      },
      {
        "id": "iw1_24",
        "x1": 167,
        "y1": 171,
        "x2": 237,
        "y2": 171
      },
      {
        "id": "iw2_24",
        "x1": 237,
        "y1": 171,
        "x2": 237,
        "y2": 241
      },
      {
        "id": "iw3_24",
        "x1": 167,
        "y1": 241,
        "x2": 237,
        "y2": 241
      }
    ],
    "arrows": [
      {
        "id": "arr_24_1",
        "type": "straight",
        "startX": 298,
        "startY": 200,
        "endX": 322,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_24_2",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_24_3",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_24_4",
        "type": "straight",
        "startX": 200,
        "startY": 262,
        "endX": 200,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_24_5",
        "type": "straight",
        "startX": 174,
        "startY": 220,
        "endX": 150,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_24_6",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_24_7",
        "type": "straight",
        "startX": 212,
        "startY": 220,
        "endX": 188,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_24_8",
        "type": "straight",
        "startX": 200,
        "startY": 156,
        "endX": 200,
        "endY": 132,
        "dir": "up"
      },
      {
        "id": "arr_24_9",
        "type": "straight",
        "startX": 244,
        "startY": 200,
        "endX": 268,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_24_10",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_24_11",
        "type": "straight",
        "startX": 72,
        "startY": 316,
        "endX": 72,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_24_12",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_24_13",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_24_14",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 25,
    "name": "Labyrinth 25",
    "walls": [
      {
        "id": "w_t1_25",
        "x1": 66,
        "y1": 72,
        "x2": 181,
        "y2": 72
      },
      {
        "id": "w_t2_25",
        "x1": 217,
        "y1": 72,
        "x2": 330,
        "y2": 72
      },
      {
        "id": "w_b1_25",
        "x1": 66,
        "y1": 321,
        "x2": 178,
        "y2": 321
      },
      {
        "id": "w_b2_25",
        "x1": 214,
        "y1": 321,
        "x2": 330,
        "y2": 321
      },
      {
        "id": "w_l1_25",
        "x1": 66,
        "y1": 72,
        "x2": 66,
        "y2": 165
      },
      {
        "id": "w_l2_25",
        "x1": 66,
        "y1": 201,
        "x2": 66,
        "y2": 321
      },
      {
        "id": "w_r1_25",
        "x1": 330,
        "y1": 72,
        "x2": 330,
        "y2": 178
      },
      {
        "id": "w_r2_25",
        "x1": 330,
        "y1": 214,
        "x2": 330,
        "y2": 321
      },
      {
        "id": "iw1_25",
        "x1": 163,
        "y1": 161,
        "x2": 233,
        "y2": 161
      },
      {
        "id": "iw2_25",
        "x1": 233,
        "y1": 161,
        "x2": 233,
        "y2": 231
      },
      {
        "id": "iw3_25",
        "x1": 163,
        "y1": 231,
        "x2": 233,
        "y2": 231
      }
    ],
    "arrows": [
      {
        "id": "arr_25_1",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_25_2",
        "type": "straight",
        "startX": 120,
        "startY": 180,
        "endX": 96,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_25_3",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_25_4",
        "type": "straight",
        "startX": 200,
        "startY": 244,
        "endX": 200,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_25_5",
        "type": "straight",
        "startX": 200,
        "startY": 120,
        "endX": 200,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_25_6",
        "type": "straight",
        "startX": 174,
        "startY": 180,
        "endX": 150,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_25_7",
        "type": "straight",
        "startX": 212,
        "startY": 180,
        "endX": 188,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_25_8",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_25_9",
        "type": "straight",
        "startX": 280,
        "startY": 200,
        "endX": 304,
        "endY": 200,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 26,
    "name": "Labyrinth 26",
    "walls": [
      {
        "id": "w_t1_26",
        "x1": 71,
        "y1": 65,
        "x2": 175,
        "y2": 65
      },
      {
        "id": "w_t2_26",
        "x1": 211,
        "y1": 65,
        "x2": 316,
        "y2": 65
      },
      {
        "id": "w_b1_26",
        "x1": 71,
        "y1": 328,
        "x2": 177,
        "y2": 328
      },
      {
        "id": "w_b2_26",
        "x1": 213,
        "y1": 328,
        "x2": 316,
        "y2": 328
      },
      {
        "id": "w_l1_26",
        "x1": 71,
        "y1": 65,
        "x2": 71,
        "y2": 166
      },
      {
        "id": "w_l2_26",
        "x1": 71,
        "y1": 202,
        "x2": 71,
        "y2": 328
      },
      {
        "id": "w_r1_26",
        "x1": 316,
        "y1": 65,
        "x2": 316,
        "y2": 189
      },
      {
        "id": "w_r2_26",
        "x1": 316,
        "y1": 225,
        "x2": 316,
        "y2": 328
      },
      {
        "id": "iw1_26",
        "x1": 158,
        "y1": 161,
        "x2": 228,
        "y2": 161
      },
      {
        "id": "iw2_26",
        "x1": 228,
        "y1": 161,
        "x2": 228,
        "y2": 231
      },
      {
        "id": "iw3_26",
        "x1": 158,
        "y1": 231,
        "x2": 228,
        "y2": 231
      }
    ],
    "arrows": [
      {
        "id": "arr_26_1",
        "type": "straight",
        "startX": 328,
        "startY": 232,
        "endX": 328,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_26_2",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 84
          },
          {
            "x": 200,
            "y": 84
          },
          {
            "x": 200,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_26_3",
        "type": "straight",
        "startX": 120,
        "startY": 180,
        "endX": 96,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_26_4",
        "type": "straight",
        "startX": 328,
        "startY": 192,
        "endX": 328,
        "endY": 168,
        "dir": "up"
      },
      {
        "id": "arr_26_5",
        "type": "straight",
        "startX": 200,
        "startY": 156,
        "endX": 200,
        "endY": 132,
        "dir": "up"
      },
      {
        "id": "arr_26_6",
        "type": "straight",
        "startX": 328,
        "startY": 280,
        "endX": 328,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_26_7",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_26_8",
        "type": "straight",
        "startX": 244,
        "startY": 200,
        "endX": 268,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_26_9",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 244
          },
          {
            "x": 200,
            "y": 244
          },
          {
            "x": 200,
            "y": 268
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_26_10",
        "type": "straight",
        "startX": 328,
        "startY": 120,
        "endX": 328,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_26_11",
        "type": "straight",
        "startX": 212,
        "startY": 180,
        "endX": 188,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_26_12",
        "type": "straight",
        "startX": 174,
        "startY": 180,
        "endX": 150,
        "endY": 180,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 27,
    "name": "Labyrinth 27",
    "walls": [
      {
        "id": "w_t1_27",
        "x1": 77,
        "y1": 78,
        "x2": 180,
        "y2": 78
      },
      {
        "id": "w_t2_27",
        "x1": 216,
        "y1": 78,
        "x2": 323,
        "y2": 78
      },
      {
        "id": "w_b1_27",
        "x1": 77,
        "y1": 335,
        "x2": 188,
        "y2": 335
      },
      {
        "id": "w_b2_27",
        "x1": 224,
        "y1": 335,
        "x2": 323,
        "y2": 335
      },
      {
        "id": "w_l1_27",
        "x1": 77,
        "y1": 78,
        "x2": 77,
        "y2": 178
      },
      {
        "id": "w_l2_27",
        "x1": 77,
        "y1": 214,
        "x2": 77,
        "y2": 335
      },
      {
        "id": "w_r1_27",
        "x1": 323,
        "y1": 78,
        "x2": 323,
        "y2": 185
      },
      {
        "id": "w_r2_27",
        "x1": 323,
        "y1": 221,
        "x2": 323,
        "y2": 335
      },
      {
        "id": "iw1_27",
        "x1": 165,
        "y1": 171,
        "x2": 235,
        "y2": 171
      },
      {
        "id": "iw2_27",
        "x1": 235,
        "y1": 171,
        "x2": 235,
        "y2": 241
      },
      {
        "id": "iw3_27",
        "x1": 165,
        "y1": 241,
        "x2": 235,
        "y2": 241
      }
    ],
    "arrows": [
      {
        "id": "arr_27_1",
        "type": "straight",
        "startX": 262,
        "startY": 200,
        "endX": 286,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_27_2",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 120
          },
          {
            "x": 200,
            "y": 120
          },
          {
            "x": 200,
            "y": 96
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_27_3",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_27_4",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_27_5",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_27_6",
        "type": "straight",
        "startX": 200,
        "startY": 280,
        "endX": 200,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_27_7",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_27_8",
        "type": "straight",
        "startX": 212,
        "startY": 200,
        "endX": 188,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_27_9",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 28,
    "name": "Labyrinth 28",
    "walls": [
      {
        "id": "w_t1_28",
        "x1": 82,
        "y1": 71,
        "x2": 185,
        "y2": 71
      },
      {
        "id": "w_t2_28",
        "x1": 221,
        "y1": 71,
        "x2": 330,
        "y2": 71
      },
      {
        "id": "w_b1_28",
        "x1": 82,
        "y1": 322,
        "x2": 199,
        "y2": 322
      },
      {
        "id": "w_b2_28",
        "x1": 235,
        "y1": 322,
        "x2": 330,
        "y2": 322
      },
      {
        "id": "w_l1_28",
        "x1": 82,
        "y1": 71,
        "x2": 82,
        "y2": 169
      },
      {
        "id": "w_l2_28",
        "x1": 82,
        "y1": 205,
        "x2": 82,
        "y2": 322
      },
      {
        "id": "w_r1_28",
        "x1": 330,
        "y1": 71,
        "x2": 330,
        "y2": 186
      },
      {
        "id": "w_r2_28",
        "x1": 330,
        "y1": 222,
        "x2": 330,
        "y2": 322
      },
      {
        "id": "iw1_28",
        "x1": 117,
        "y1": 151,
        "x2": 295,
        "y2": 151
      },
      {
        "id": "iw2_28",
        "x1": 117,
        "y1": 241,
        "x2": 295,
        "y2": 241
      }
    ],
    "arrows": [
      {
        "id": "arr_28_1",
        "type": "straight",
        "startX": 72,
        "startY": 298,
        "endX": 72,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_28_2",
        "type": "straight",
        "startX": 72,
        "startY": 78,
        "endX": 72,
        "endY": 102,
        "dir": "down"
      },
      {
        "id": "arr_28_3",
        "type": "straight",
        "startX": 322,
        "startY": 180,
        "endX": 298,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_28_4",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_28_5",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 244
          },
          {
            "x": 72,
            "y": 244
          },
          {
            "x": 72,
            "y": 268
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_28_6",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 262
          },
          {
            "x": 220,
            "y": 262
          },
          {
            "x": 220,
            "y": 286
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_28_7",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_28_8",
        "type": "straight",
        "startX": 200,
        "startY": 138,
        "endX": 200,
        "endY": 114,
        "dir": "up"
      },
      {
        "id": "arr_28_9",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 316
          },
          {
            "x": 220,
            "y": 316
          },
          {
            "x": 220,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_28_10",
        "type": "straight",
        "startX": 168,
        "startY": 200,
        "endX": 192,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_28_11",
        "type": "straight",
        "startX": 96,
        "startY": 200,
        "endX": 120,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_28_12",
        "type": "straight",
        "startX": 244,
        "startY": 200,
        "endX": 268,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_28_13",
        "type": "straight",
        "startX": 250,
        "startY": 180,
        "endX": 226,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_28_14",
        "type": "straight",
        "startX": 72,
        "startY": 188,
        "endX": 72,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_28_15",
        "type": "straight",
        "startX": 298,
        "startY": 200,
        "endX": 322,
        "endY": 200,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 29,
    "name": "Labyrinth 29",
    "walls": [
      {
        "id": "w_t1_29",
        "x1": 67,
        "y1": 84,
        "x2": 168,
        "y2": 84
      },
      {
        "id": "w_t2_29",
        "x1": 204,
        "y1": 84,
        "x2": 316,
        "y2": 84
      },
      {
        "id": "w_b1_29",
        "x1": 67,
        "y1": 329,
        "x2": 162,
        "y2": 329
      },
      {
        "id": "w_b2_29",
        "x1": 198,
        "y1": 329,
        "x2": 316,
        "y2": 329
      },
      {
        "id": "w_l1_29",
        "x1": 67,
        "y1": 84,
        "x2": 67,
        "y2": 180
      },
      {
        "id": "w_l2_29",
        "x1": 67,
        "y1": 216,
        "x2": 67,
        "y2": 329
      },
      {
        "id": "w_r1_29",
        "x1": 316,
        "y1": 84,
        "x2": 316,
        "y2": 182
      },
      {
        "id": "w_r2_29",
        "x1": 316,
        "y1": 218,
        "x2": 316,
        "y2": 329
      },
      {
        "id": "iw1_29",
        "x1": 102,
        "y1": 161,
        "x2": 281,
        "y2": 161
      },
      {
        "id": "iw2_29",
        "x1": 102,
        "y1": 251,
        "x2": 281,
        "y2": 251
      }
    ],
    "arrows": [
      {
        "id": "arr_29_1",
        "type": "straight",
        "startX": 150,
        "startY": 72,
        "endX": 174,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_29_2",
        "type": "straight",
        "startX": 200,
        "startY": 102,
        "endX": 200,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_29_3",
        "type": "straight",
        "startX": 328,
        "startY": 114,
        "endX": 328,
        "endY": 138,
        "dir": "down"
      },
      {
        "id": "arr_29_4",
        "type": "straight",
        "startX": 168,
        "startY": 200,
        "endX": 192,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_29_5",
        "type": "straight",
        "startX": 328,
        "startY": 188,
        "endX": 328,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_29_6",
        "type": "straight",
        "startX": 96,
        "startY": 200,
        "endX": 120,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_29_7",
        "type": "straight",
        "startX": 180,
        "startY": 262,
        "endX": 180,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_29_8",
        "type": "straight",
        "startX": 208,
        "startY": 72,
        "endX": 232,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_29_9",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_29_10",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_29_11",
        "type": "straight",
        "startX": 180,
        "startY": 120,
        "endX": 180,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_29_12",
        "type": "straight",
        "startX": 328,
        "startY": 262,
        "endX": 328,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_29_13",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_29_14",
        "type": "straight",
        "startX": 102,
        "startY": 72,
        "endX": 78,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_29_15",
        "type": "straight",
        "startX": 280,
        "startY": 72,
        "endX": 304,
        "endY": 72,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 30,
    "name": "Labyrinth 30",
    "walls": [
      {
        "id": "w_t1_30",
        "x1": 72,
        "y1": 77,
        "x2": 173,
        "y2": 77
      },
      {
        "id": "w_t2_30",
        "x1": 209,
        "y1": 77,
        "x2": 323,
        "y2": 77
      },
      {
        "id": "w_b1_30",
        "x1": 72,
        "y1": 317,
        "x2": 172,
        "y2": 317
      },
      {
        "id": "w_b2_30",
        "x1": 208,
        "y1": 317,
        "x2": 323,
        "y2": 317
      },
      {
        "id": "w_l1_30",
        "x1": 72,
        "y1": 77,
        "x2": 72,
        "y2": 173
      },
      {
        "id": "w_l2_30",
        "x1": 72,
        "y1": 209,
        "x2": 72,
        "y2": 317
      },
      {
        "id": "w_r1_30",
        "x1": 323,
        "y1": 77,
        "x2": 323,
        "y2": 184
      },
      {
        "id": "w_r2_30",
        "x1": 323,
        "y1": 220,
        "x2": 323,
        "y2": 317
      },
      {
        "id": "iw1_30",
        "x1": 107,
        "y1": 152,
        "x2": 288,
        "y2": 152
      },
      {
        "id": "iw2_30",
        "x1": 107,
        "y1": 242,
        "x2": 288,
        "y2": 242
      }
    ],
    "arrows": [
      {
        "id": "arr_30_1",
        "type": "straight",
        "startX": 322,
        "startY": 328,
        "endX": 298,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_30_2",
        "type": "straight",
        "startX": 208,
        "startY": 200,
        "endX": 232,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_30_3",
        "type": "straight",
        "startX": 114,
        "startY": 200,
        "endX": 138,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_30_4",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_30_5",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 298
          },
          {
            "x": 200,
            "y": 298
          },
          {
            "x": 200,
            "y": 322
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_30_6",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_30_7",
        "type": "straight",
        "startX": 262,
        "startY": 200,
        "endX": 286,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_30_8",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 84
          },
          {
            "x": 200,
            "y": 84
          },
          {
            "x": 200,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_30_9",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_30_10",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_30_11",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_30_12",
        "type": "straight",
        "startX": 174,
        "startY": 328,
        "endX": 150,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_30_13",
        "type": "straight",
        "startX": 120,
        "startY": 328,
        "endX": 96,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_30_14",
        "type": "straight",
        "startX": 168,
        "startY": 200,
        "endX": 192,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_30_15",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_30_16",
        "type": "straight",
        "startX": 268,
        "startY": 328,
        "endX": 244,
        "endY": 328,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 31,
    "name": "Labyrinth 31",
    "walls": [
      {
        "id": "w_t1_31",
        "x1": 78,
        "y1": 70,
        "x2": 178,
        "y2": 70
      },
      {
        "id": "w_t2_31",
        "x1": 214,
        "y1": 70,
        "x2": 330,
        "y2": 70
      },
      {
        "id": "w_b1_31",
        "x1": 78,
        "y1": 324,
        "x2": 184,
        "y2": 324
      },
      {
        "id": "w_b2_31",
        "x1": 220,
        "y1": 324,
        "x2": 330,
        "y2": 324
      },
      {
        "id": "w_l1_31",
        "x1": 78,
        "y1": 70,
        "x2": 78,
        "y2": 174
      },
      {
        "id": "w_l2_31",
        "x1": 78,
        "y1": 210,
        "x2": 78,
        "y2": 324
      },
      {
        "id": "w_r1_31",
        "x1": 330,
        "y1": 70,
        "x2": 330,
        "y2": 170
      },
      {
        "id": "w_r2_31",
        "x1": 330,
        "y1": 206,
        "x2": 330,
        "y2": 324
      },
      {
        "id": "iw1_31",
        "x1": 113,
        "y1": 152,
        "x2": 295,
        "y2": 152
      },
      {
        "id": "iw2_31",
        "x1": 113,
        "y1": 242,
        "x2": 295,
        "y2": 242
      }
    ],
    "arrows": [
      {
        "id": "arr_31_1",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_31_2",
        "type": "straight",
        "startX": 262,
        "startY": 180,
        "endX": 286,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_31_3",
        "type": "straight",
        "startX": 322,
        "startY": 200,
        "endX": 298,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_31_4",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_31_5",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_31_6",
        "type": "straight",
        "startX": 200,
        "startY": 262,
        "endX": 200,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_31_7",
        "type": "straight",
        "startX": 150,
        "startY": 180,
        "endX": 174,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_31_8",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 102
          },
          {
            "x": 200,
            "y": 102
          },
          {
            "x": 200,
            "y": 78
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_31_9",
        "type": "straight",
        "startX": 156,
        "startY": 200,
        "endX": 132,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_31_10",
        "type": "straight",
        "startX": 250,
        "startY": 200,
        "endX": 226,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_31_11",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_31_12",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_31_13",
        "type": "straight",
        "startX": 212,
        "startY": 200,
        "endX": 188,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_31_14",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_31_15",
        "type": "straight",
        "startX": 208,
        "startY": 180,
        "endX": 232,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_31_16",
        "type": "straight",
        "startX": 96,
        "startY": 180,
        "endX": 120,
        "endY": 180,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 32,
    "name": "Labyrinth 32",
    "walls": [
      {
        "id": "w_t1_32",
        "x1": 83,
        "y1": 83,
        "x2": 172,
        "y2": 83
      },
      {
        "id": "w_t2_32",
        "x1": 208,
        "y1": 83,
        "x2": 316,
        "y2": 83
      },
      {
        "id": "w_b1_32",
        "x1": 83,
        "y1": 331,
        "x2": 183,
        "y2": 331
      },
      {
        "id": "w_b2_32",
        "x1": 219,
        "y1": 331,
        "x2": 316,
        "y2": 331
      },
      {
        "id": "w_l1_32",
        "x1": 83,
        "y1": 83,
        "x2": 83,
        "y2": 185
      },
      {
        "id": "w_l2_32",
        "x1": 83,
        "y1": 221,
        "x2": 83,
        "y2": 331
      },
      {
        "id": "w_r1_32",
        "x1": 316,
        "y1": 83,
        "x2": 316,
        "y2": 191
      },
      {
        "id": "w_r2_32",
        "x1": 316,
        "y1": 227,
        "x2": 316,
        "y2": 331
      },
      {
        "id": "iw1_32",
        "x1": 123,
        "y1": 177,
        "x2": 276,
        "y2": 177
      },
      {
        "id": "iw2_32",
        "x1": 199,
        "y1": 177,
        "x2": 199,
        "y2": 291
      }
    ],
    "arrows": [
      {
        "id": "arr_32_1",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 212
          },
          {
            "x": 72,
            "y": 212
          },
          {
            "x": 72,
            "y": 188
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_32_2",
        "type": "straight",
        "startX": 250,
        "startY": 72,
        "endX": 226,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_32_3",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 174
          },
          {
            "x": 72,
            "y": 174
          },
          {
            "x": 72,
            "y": 150
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_32_4",
        "type": "straight",
        "startX": 328,
        "startY": 174,
        "endX": 328,
        "endY": 150,
        "dir": "up"
      },
      {
        "id": "arr_32_5",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_32_6",
        "type": "straight",
        "startX": 120,
        "startY": 72,
        "endX": 96,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_32_7",
        "type": "straight",
        "startX": 328,
        "startY": 232,
        "endX": 328,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_32_8",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 250
          },
          {
            "x": 72,
            "y": 250
          },
          {
            "x": 72,
            "y": 226
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_32_9",
        "type": "straight",
        "startX": 72,
        "startY": 298,
        "endX": 72,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_32_10",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_32_11",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_32_12",
        "type": "straight",
        "startX": 200,
        "startY": 102,
        "endX": 200,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_32_13",
        "type": "straight",
        "startX": 280,
        "startY": 72,
        "endX": 304,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_32_14",
        "type": "straight",
        "startX": 328,
        "startY": 244,
        "endX": 328,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_32_15",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_32_16",
        "type": "straight",
        "startX": 180,
        "startY": 102,
        "endX": 180,
        "endY": 78,
        "dir": "up"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 33,
    "name": "Labyrinth 33",
    "walls": [
      {
        "id": "w_t1_33",
        "x1": 68,
        "y1": 77,
        "x2": 167,
        "y2": 77
      },
      {
        "id": "w_t2_33",
        "x1": 203,
        "y1": 77,
        "x2": 323,
        "y2": 77
      },
      {
        "id": "w_b1_33",
        "x1": 68,
        "y1": 318,
        "x2": 183,
        "y2": 318
      },
      {
        "id": "w_b2_33",
        "x1": 219,
        "y1": 318,
        "x2": 323,
        "y2": 318
      },
      {
        "id": "w_l1_33",
        "x1": 68,
        "y1": 77,
        "x2": 68,
        "y2": 177
      },
      {
        "id": "w_l2_33",
        "x1": 68,
        "y1": 213,
        "x2": 68,
        "y2": 318
      },
      {
        "id": "w_r1_33",
        "x1": 323,
        "y1": 77,
        "x2": 323,
        "y2": 167
      },
      {
        "id": "w_r2_33",
        "x1": 323,
        "y1": 203,
        "x2": 323,
        "y2": 318
      },
      {
        "id": "iw1_33",
        "x1": 108,
        "y1": 167,
        "x2": 283,
        "y2": 167
      },
      {
        "id": "iw2_33",
        "x1": 195,
        "y1": 167,
        "x2": 195,
        "y2": 278
      }
    ],
    "arrows": [
      {
        "id": "arr_33_1",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_33_2",
        "type": "straight",
        "startX": 168,
        "startY": 328,
        "endX": 192,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_33_3",
        "type": "straight",
        "startX": 96,
        "startY": 328,
        "endX": 120,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_33_4",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_33_5",
        "type": "straight",
        "startX": 244,
        "startY": 328,
        "endX": 268,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_33_6",
        "type": "straight",
        "startX": 298,
        "startY": 328,
        "endX": 322,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_33_7",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_33_8",
        "type": "straight",
        "startX": 180,
        "startY": 84,
        "endX": 180,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_33_9",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_33_10",
        "type": "straight",
        "startX": 200,
        "startY": 262,
        "endX": 200,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_33_11",
        "type": "straight",
        "startX": 180,
        "startY": 156,
        "endX": 180,
        "endY": 132,
        "dir": "up"
      },
      {
        "id": "arr_33_12",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_33_13",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_33_14",
        "type": "straight",
        "startX": 208,
        "startY": 180,
        "endX": 232,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_33_15",
        "type": "straight",
        "startX": 262,
        "startY": 180,
        "endX": 286,
        "endY": 180,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 34,
    "name": "Labyrinth 34",
    "walls": [
      {
        "id": "w_t1_34",
        "x1": 73,
        "y1": 70,
        "x2": 171,
        "y2": 70
      },
      {
        "id": "w_t2_34",
        "x1": 207,
        "y1": 70,
        "x2": 330,
        "y2": 70
      },
      {
        "id": "w_b1_34",
        "x1": 73,
        "y1": 325,
        "x2": 194,
        "y2": 325
      },
      {
        "id": "w_b2_34",
        "x1": 230,
        "y1": 325,
        "x2": 330,
        "y2": 325
      },
      {
        "id": "w_l1_34",
        "x1": 73,
        "y1": 70,
        "x2": 73,
        "y2": 178
      },
      {
        "id": "w_l2_34",
        "x1": 73,
        "y1": 214,
        "x2": 73,
        "y2": 325
      },
      {
        "id": "w_r1_34",
        "x1": 330,
        "y1": 70,
        "x2": 330,
        "y2": 178
      },
      {
        "id": "w_r2_34",
        "x1": 330,
        "y1": 214,
        "x2": 330,
        "y2": 325
      },
      {
        "id": "iw1_34",
        "x1": 113,
        "y1": 167,
        "x2": 290,
        "y2": 167
      },
      {
        "id": "iw2_34",
        "x1": 201,
        "y1": 167,
        "x2": 201,
        "y2": 285
      }
    ],
    "arrows": [
      {
        "id": "arr_34_1",
        "type": "straight",
        "startX": 280,
        "startY": 200,
        "endX": 304,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_34_2",
        "type": "straight",
        "startX": 226,
        "startY": 200,
        "endX": 250,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_34_3",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_34_4",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 84
          },
          {
            "x": 200,
            "y": 84
          },
          {
            "x": 200,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_34_5",
        "type": "straight",
        "startX": 220,
        "startY": 316,
        "endX": 220,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_34_6",
        "type": "straight",
        "startX": 220,
        "startY": 208,
        "endX": 220,
        "endY": 232,
        "dir": "down"
      },
      {
        "id": "arr_34_7",
        "type": "straight",
        "startX": 220,
        "startY": 262,
        "endX": 220,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_34_8",
        "type": "straight",
        "startX": 180,
        "startY": 84,
        "endX": 180,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_34_9",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_34_10",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 35,
    "name": "Labyrinth 35",
    "walls": [
      {
        "id": "w_t1_35",
        "x1": 79,
        "y1": 83,
        "x2": 166,
        "y2": 83
      },
      {
        "id": "w_t2_35",
        "x1": 202,
        "y1": 83,
        "x2": 316,
        "y2": 83
      },
      {
        "id": "w_b1_35",
        "x1": 79,
        "y1": 332,
        "x2": 168,
        "y2": 332
      },
      {
        "id": "w_b2_35",
        "x1": 204,
        "y1": 332,
        "x2": 316,
        "y2": 332
      },
      {
        "id": "w_l1_35",
        "x1": 79,
        "y1": 83,
        "x2": 79,
        "y2": 189
      },
      {
        "id": "w_l2_35",
        "x1": 79,
        "y1": 225,
        "x2": 79,
        "y2": 332
      },
      {
        "id": "w_r1_35",
        "x1": 316,
        "y1": 83,
        "x2": 316,
        "y2": 200
      },
      {
        "id": "w_r2_35",
        "x1": 316,
        "y1": 236,
        "x2": 316,
        "y2": 332
      },
      {
        "id": "iw1_35",
        "x1": 119,
        "y1": 177,
        "x2": 276,
        "y2": 177
      },
      {
        "id": "iw2_35",
        "x1": 197,
        "y1": 177,
        "x2": 197,
        "y2": 292
      }
    ],
    "arrows": [
      {
        "id": "arr_35_1",
        "type": "straight",
        "startX": 132,
        "startY": 72,
        "endX": 156,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_35_2",
        "type": "straight",
        "startX": 208,
        "startY": 220,
        "endX": 232,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_35_3",
        "type": "straight",
        "startX": 328,
        "startY": 262,
        "endX": 328,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_35_4",
        "type": "straight",
        "startX": 262,
        "startY": 220,
        "endX": 286,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_35_5",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_35_6",
        "type": "straight",
        "startX": 180,
        "startY": 138,
        "endX": 180,
        "endY": 114,
        "dir": "up"
      },
      {
        "id": "arr_35_7",
        "type": "straight",
        "startX": 328,
        "startY": 192,
        "endX": 328,
        "endY": 168,
        "dir": "up"
      },
      {
        "id": "arr_35_8",
        "type": "straight",
        "startX": 180,
        "startY": 84,
        "endX": 180,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_35_9",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_35_10",
        "type": "straight",
        "startX": 180,
        "startY": 226,
        "endX": 180,
        "endY": 250,
        "dir": "down"
      },
      {
        "id": "arr_35_11",
        "type": "straight",
        "startX": 180,
        "startY": 298,
        "endX": 180,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_35_12",
        "type": "straight",
        "startX": 328,
        "startY": 250,
        "endX": 328,
        "endY": 226,
        "dir": "up"
      },
      {
        "id": "arr_35_13",
        "type": "straight",
        "startX": 188,
        "startY": 72,
        "endX": 212,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_35_14",
        "type": "straight",
        "startX": 262,
        "startY": 72,
        "endX": 286,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_35_15",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_35_16",
        "type": "straight",
        "startX": 192,
        "startY": 200,
        "endX": 168,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 36,
    "name": "Labyrinth 36",
    "walls": [
      {
        "id": "w_t1_36",
        "x1": 84,
        "y1": 76,
        "x2": 196,
        "y2": 76
      },
      {
        "id": "w_t2_36",
        "x1": 232,
        "y1": 76,
        "x2": 323,
        "y2": 76
      },
      {
        "id": "w_b1_36",
        "x1": 84,
        "y1": 319,
        "x2": 178,
        "y2": 319
      },
      {
        "id": "w_b2_36",
        "x1": 214,
        "y1": 319,
        "x2": 323,
        "y2": 319
      },
      {
        "id": "w_l1_36",
        "x1": 84,
        "y1": 76,
        "x2": 84,
        "y2": 181
      },
      {
        "id": "w_l2_36",
        "x1": 84,
        "y1": 217,
        "x2": 84,
        "y2": 319
      },
      {
        "id": "w_r1_36",
        "x1": 323,
        "y1": 76,
        "x2": 323,
        "y2": 175
      },
      {
        "id": "w_r2_36",
        "x1": 323,
        "y1": 211,
        "x2": 323,
        "y2": 319
      },
      {
        "id": "iw1_36",
        "x1": 124,
        "y1": 126,
        "x2": 174,
        "y2": 126
      },
      {
        "id": "iw2_36",
        "x1": 233,
        "y1": 269,
        "x2": 283,
        "y2": 269
      }
    ],
    "arrows": [
      {
        "id": "arr_36_1",
        "type": "straight",
        "startX": 72,
        "startY": 298,
        "endX": 72,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_36_2",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 226
          },
          {
            "x": 200,
            "y": 226
          },
          {
            "x": 200,
            "y": 250
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_36_3",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_36_4",
        "type": "straight",
        "startX": 72,
        "startY": 138,
        "endX": 72,
        "endY": 114,
        "dir": "up"
      },
      {
        "id": "arr_36_5",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_36_6",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 102
          },
          {
            "x": 220,
            "y": 102
          },
          {
            "x": 220,
            "y": 78
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_36_7",
        "type": "straight",
        "startX": 220,
        "startY": 212,
        "endX": 220,
        "endY": 188,
        "dir": "up"
      },
      {
        "id": "arr_36_8",
        "type": "straight",
        "startX": 72,
        "startY": 212,
        "endX": 72,
        "endY": 188,
        "dir": "up"
      },
      {
        "id": "arr_36_9",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 168
          },
          {
            "x": 200,
            "y": 168
          },
          {
            "x": 200,
            "y": 192
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_36_10",
        "type": "straight",
        "startX": 220,
        "startY": 268,
        "endX": 220,
        "endY": 244,
        "dir": "up"
      },
      {
        "id": "arr_36_11",
        "type": "straight",
        "startX": 268,
        "startY": 200,
        "endX": 244,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_36_12",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_36_13",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 174
          },
          {
            "x": 220,
            "y": 174
          },
          {
            "x": 220,
            "y": 150
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_36_14",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_36_15",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 244
          },
          {
            "x": 72,
            "y": 244
          },
          {
            "x": 72,
            "y": 268
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_36_16",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_36_17",
        "type": "straight",
        "startX": 192,
        "startY": 200,
        "endX": 168,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 37,
    "name": "Labyrinth 37",
    "walls": [
      {
        "id": "w_t1_37",
        "x1": 69,
        "y1": 69,
        "x2": 191,
        "y2": 69
      },
      {
        "id": "w_t2_37",
        "x1": 227,
        "y1": 69,
        "x2": 330,
        "y2": 69
      },
      {
        "id": "w_b1_37",
        "x1": 69,
        "y1": 326,
        "x2": 178,
        "y2": 326
      },
      {
        "id": "w_b2_37",
        "x1": 214,
        "y1": 326,
        "x2": 330,
        "y2": 326
      },
      {
        "id": "w_l1_37",
        "x1": 69,
        "y1": 69,
        "x2": 69,
        "y2": 182
      },
      {
        "id": "w_l2_37",
        "x1": 69,
        "y1": 218,
        "x2": 69,
        "y2": 326
      },
      {
        "id": "w_r1_37",
        "x1": 330,
        "y1": 69,
        "x2": 330,
        "y2": 186
      },
      {
        "id": "w_r2_37",
        "x1": 330,
        "y1": 222,
        "x2": 330,
        "y2": 326
      },
      {
        "id": "iw1_37",
        "x1": 109,
        "y1": 119,
        "x2": 159,
        "y2": 119
      },
      {
        "id": "iw2_37",
        "x1": 240,
        "y1": 276,
        "x2": 290,
        "y2": 276
      }
    ],
    "arrows": [
      {
        "id": "arr_37_1",
        "type": "straight",
        "startX": 200,
        "startY": 132,
        "endX": 200,
        "endY": 156,
        "dir": "down"
      },
      {
        "id": "arr_37_2",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 78
          },
          {
            "x": 200,
            "y": 78
          },
          {
            "x": 200,
            "y": 102
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_37_3",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_37_4",
        "type": "straight",
        "startX": 262,
        "startY": 200,
        "endX": 286,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_37_5",
        "type": "straight",
        "startX": 208,
        "startY": 200,
        "endX": 232,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_37_6",
        "type": "straight",
        "startX": 200,
        "startY": 208,
        "endX": 200,
        "endY": 232,
        "dir": "down"
      },
      {
        "id": "arr_37_7",
        "type": "straight",
        "startX": 150,
        "startY": 200,
        "endX": 174,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_37_8",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 262
          },
          {
            "x": 200,
            "y": 262
          },
          {
            "x": 200,
            "y": 286
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_37_9",
        "type": "straight",
        "startX": 220,
        "startY": 84,
        "endX": 220,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_37_10",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 316
          },
          {
            "x": 200,
            "y": 316
          },
          {
            "x": 200,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_37_11",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_37_12",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 38,
    "name": "Labyrinth 38",
    "walls": [
      {
        "id": "w_t1_38",
        "x1": 74,
        "y1": 82,
        "x2": 185,
        "y2": 82
      },
      {
        "id": "w_t2_38",
        "x1": 221,
        "y1": 82,
        "x2": 316,
        "y2": 82
      },
      {
        "id": "w_b1_38",
        "x1": 74,
        "y1": 333,
        "x2": 179,
        "y2": 333
      },
      {
        "id": "w_b2_38",
        "x1": 215,
        "y1": 333,
        "x2": 316,
        "y2": 333
      },
      {
        "id": "w_l1_38",
        "x1": 74,
        "y1": 82,
        "x2": 74,
        "y2": 193
      },
      {
        "id": "w_l2_38",
        "x1": 74,
        "y1": 229,
        "x2": 74,
        "y2": 333
      },
      {
        "id": "w_r1_38",
        "x1": 316,
        "y1": 82,
        "x2": 316,
        "y2": 182
      },
      {
        "id": "w_r2_38",
        "x1": 316,
        "y1": 218,
        "x2": 316,
        "y2": 333
      },
      {
        "id": "iw1_38",
        "x1": 114,
        "y1": 132,
        "x2": 164,
        "y2": 132
      },
      {
        "id": "iw2_38",
        "x1": 226,
        "y1": 283,
        "x2": 276,
        "y2": 283
      }
    ],
    "arrows": [
      {
        "id": "arr_38_1",
        "type": "straight",
        "startX": 200,
        "startY": 226,
        "endX": 200,
        "endY": 250,
        "dir": "down"
      },
      {
        "id": "arr_38_2",
        "type": "straight",
        "startX": 340,
        "startY": 72,
        "endX": 316,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_38_3",
        "type": "straight",
        "startX": 328,
        "startY": 138,
        "endX": 328,
        "endY": 114,
        "dir": "up"
      },
      {
        "id": "arr_38_4",
        "type": "straight",
        "startX": 328,
        "startY": 262,
        "endX": 328,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_38_5",
        "type": "straight",
        "startX": 328,
        "startY": 168,
        "endX": 328,
        "endY": 192,
        "dir": "down"
      },
      {
        "id": "arr_38_6",
        "type": "straight",
        "startX": 200,
        "startY": 212,
        "endX": 200,
        "endY": 188,
        "dir": "up"
      },
      {
        "id": "arr_38_7",
        "type": "straight",
        "startX": 262,
        "startY": 200,
        "endX": 286,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_38_8",
        "type": "straight",
        "startX": 200,
        "startY": 156,
        "endX": 200,
        "endY": 132,
        "dir": "up"
      },
      {
        "id": "arr_38_9",
        "type": "straight",
        "startX": 60,
        "startY": 200,
        "endX": 84,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_38_10",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 298
          },
          {
            "x": 200,
            "y": 298
          },
          {
            "x": 200,
            "y": 322
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_38_11",
        "type": "straight",
        "startX": 250,
        "startY": 72,
        "endX": 226,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_38_12",
        "type": "straight",
        "startX": 174,
        "startY": 72,
        "endX": 150,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_38_13",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_38_14",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_38_15",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_38_16",
        "type": "straight",
        "startX": 114,
        "startY": 200,
        "endX": 138,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_38_17",
        "type": "straight",
        "startX": 208,
        "startY": 200,
        "endX": 232,
        "endY": 200,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 39,
    "name": "Labyrinth 39",
    "walls": [
      {
        "id": "w_t1_39",
        "x1": 80,
        "y1": 75,
        "x2": 190,
        "y2": 75
      },
      {
        "id": "w_t2_39",
        "x1": 226,
        "y1": 75,
        "x2": 323,
        "y2": 75
      },
      {
        "id": "w_b1_39",
        "x1": 80,
        "y1": 320,
        "x2": 189,
        "y2": 320
      },
      {
        "id": "w_b2_39",
        "x1": 225,
        "y1": 320,
        "x2": 323,
        "y2": 320
      },
      {
        "id": "w_l1_39",
        "x1": 80,
        "y1": 75,
        "x2": 80,
        "y2": 185
      },
      {
        "id": "w_l2_39",
        "x1": 80,
        "y1": 221,
        "x2": 80,
        "y2": 320
      },
      {
        "id": "w_r1_39",
        "x1": 323,
        "y1": 75,
        "x2": 323,
        "y2": 183
      },
      {
        "id": "w_r2_39",
        "x1": 323,
        "y1": 219,
        "x2": 323,
        "y2": 320
      },
      {
        "id": "iw1_39",
        "x1": 120,
        "y1": 125,
        "x2": 170,
        "y2": 125
      },
      {
        "id": "iw2_39",
        "x1": 233,
        "y1": 270,
        "x2": 283,
        "y2": 270
      }
    ],
    "arrows": [
      {
        "id": "arr_39_1",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_39_2",
        "type": "straight",
        "startX": 200,
        "startY": 150,
        "endX": 200,
        "endY": 174,
        "dir": "down"
      },
      {
        "id": "arr_39_3",
        "type": "straight",
        "startX": 250,
        "startY": 200,
        "endX": 226,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_39_4",
        "type": "straight",
        "startX": 304,
        "startY": 200,
        "endX": 280,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_39_5",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_39_6",
        "type": "straight",
        "startX": 192,
        "startY": 200,
        "endX": 168,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_39_7",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_39_8",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_39_9",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 84
          },
          {
            "x": 220,
            "y": 84
          },
          {
            "x": 220,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_39_10",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_39_11",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_39_12",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_39_13",
        "type": "straight",
        "startX": 200,
        "startY": 96,
        "endX": 200,
        "endY": 120,
        "dir": "down"
      },
      {
        "id": "arr_39_14",
        "type": "straight",
        "startX": 200,
        "startY": 188,
        "endX": 200,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_39_15",
        "type": "straight",
        "startX": 220,
        "startY": 316,
        "endX": 220,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_39_16",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_39_17",
        "type": "straight",
        "startX": 200,
        "startY": 244,
        "endX": 200,
        "endY": 268,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 40,
    "name": "Labyrinth 40",
    "walls": [
      {
        "id": "w_t1_40",
        "x1": 65,
        "y1": 68,
        "x2": 185,
        "y2": 68
      },
      {
        "id": "w_t2_40",
        "x1": 221,
        "y1": 68,
        "x2": 330,
        "y2": 68
      },
      {
        "id": "w_b1_40",
        "x1": 65,
        "y1": 328,
        "x2": 189,
        "y2": 328
      },
      {
        "id": "w_b2_40",
        "x1": 225,
        "y1": 328,
        "x2": 330,
        "y2": 328
      },
      {
        "id": "w_l1_40",
        "x1": 65,
        "y1": 68,
        "x2": 65,
        "y2": 187
      },
      {
        "id": "w_l2_40",
        "x1": 65,
        "y1": 223,
        "x2": 65,
        "y2": 328
      },
      {
        "id": "w_r1_40",
        "x1": 330,
        "y1": 68,
        "x2": 330,
        "y2": 170
      },
      {
        "id": "w_r2_40",
        "x1": 330,
        "y1": 206,
        "x2": 330,
        "y2": 328
      },
      {
        "id": "iw1_40",
        "x1": 152,
        "y1": 153,
        "x2": 242,
        "y2": 153
      },
      {
        "id": "iw2_40",
        "x1": 242,
        "y1": 153,
        "x2": 242,
        "y2": 243
      },
      {
        "id": "iw3_40",
        "x1": 152,
        "y1": 243,
        "x2": 242,
        "y2": 243
      }
    ],
    "arrows": [
      {
        "id": "arr_40_1",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_40_2",
        "type": "straight",
        "startX": 200,
        "startY": 120,
        "endX": 200,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_40_3",
        "type": "straight",
        "startX": 262,
        "startY": 180,
        "endX": 286,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_40_4",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_40_5",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_40_6",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_40_7",
        "type": "straight",
        "startX": 232,
        "startY": 200,
        "endX": 208,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_40_8",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 316
          },
          {
            "x": 220,
            "y": 316
          },
          {
            "x": 220,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_40_9",
        "type": "straight",
        "startX": 192,
        "startY": 200,
        "endX": 168,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_40_10",
        "type": "straight",
        "startX": 200,
        "startY": 262,
        "endX": 200,
        "endY": 286,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 41,
    "name": "Labyrinth 41",
    "walls": [
      {
        "id": "w_t1_41",
        "x1": 70,
        "y1": 81,
        "x2": 179,
        "y2": 81
      },
      {
        "id": "w_t2_41",
        "x1": 215,
        "y1": 81,
        "x2": 316,
        "y2": 81
      },
      {
        "id": "w_b1_41",
        "x1": 70,
        "y1": 335,
        "x2": 164,
        "y2": 335
      },
      {
        "id": "w_b2_41",
        "x1": 200,
        "y1": 335,
        "x2": 316,
        "y2": 335
      },
      {
        "id": "w_l1_41",
        "x1": 70,
        "y1": 81,
        "x2": 70,
        "y2": 198
      },
      {
        "id": "w_l2_41",
        "x1": 70,
        "y1": 234,
        "x2": 70,
        "y2": 335
      },
      {
        "id": "w_r1_41",
        "x1": 316,
        "y1": 81,
        "x2": 316,
        "y2": 191
      },
      {
        "id": "w_r2_41",
        "x1": 316,
        "y1": 227,
        "x2": 316,
        "y2": 335
      },
      {
        "id": "iw1_41",
        "x1": 148,
        "y1": 163,
        "x2": 238,
        "y2": 163
      },
      {
        "id": "iw2_41",
        "x1": 238,
        "y1": 163,
        "x2": 238,
        "y2": 253
      },
      {
        "id": "iw3_41",
        "x1": 148,
        "y1": 253,
        "x2": 238,
        "y2": 253
      }
    ],
    "arrows": [
      {
        "id": "arr_41_1",
        "type": "straight",
        "startX": 200,
        "startY": 120,
        "endX": 200,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_41_2",
        "type": "straight",
        "startX": 298,
        "startY": 200,
        "endX": 322,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_41_3",
        "type": "straight",
        "startX": 174,
        "startY": 220,
        "endX": 150,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_41_4",
        "type": "straight",
        "startX": 328,
        "startY": 120,
        "endX": 328,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_41_5",
        "type": "straight",
        "startX": 328,
        "startY": 340,
        "endX": 328,
        "endY": 316,
        "dir": "up"
      },
      {
        "id": "arr_41_6",
        "type": "straight",
        "startX": 328,
        "startY": 286,
        "endX": 328,
        "endY": 262,
        "dir": "up"
      },
      {
        "id": "arr_41_7",
        "type": "straight",
        "startX": 298,
        "startY": 72,
        "endX": 322,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_41_8",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_41_9",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_41_10",
        "type": "straight",
        "startX": 298,
        "startY": 220,
        "endX": 322,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_41_11",
        "type": "straight",
        "startX": 212,
        "startY": 220,
        "endX": 188,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_41_12",
        "type": "straight",
        "startX": 328,
        "startY": 192,
        "endX": 328,
        "endY": 168,
        "dir": "up"
      },
      {
        "id": "arr_41_13",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_41_14",
        "type": "straight",
        "startX": 180,
        "startY": 262,
        "endX": 180,
        "endY": 286,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 42,
    "name": "Labyrinth 42",
    "walls": [
      {
        "id": "w_t1_42",
        "x1": 75,
        "y1": 74,
        "x2": 184,
        "y2": 74
      },
      {
        "id": "w_t2_42",
        "x1": 220,
        "y1": 74,
        "x2": 323,
        "y2": 74
      },
      {
        "id": "w_b1_42",
        "x1": 75,
        "y1": 322,
        "x2": 174,
        "y2": 322
      },
      {
        "id": "w_b2_42",
        "x1": 210,
        "y1": 322,
        "x2": 323,
        "y2": 322
      },
      {
        "id": "w_l1_42",
        "x1": 75,
        "y1": 74,
        "x2": 75,
        "y2": 190
      },
      {
        "id": "w_l2_42",
        "x1": 75,
        "y1": 226,
        "x2": 75,
        "y2": 322
      },
      {
        "id": "w_r1_42",
        "x1": 323,
        "y1": 74,
        "x2": 323,
        "y2": 167
      },
      {
        "id": "w_r2_42",
        "x1": 323,
        "y1": 203,
        "x2": 323,
        "y2": 322
      },
      {
        "id": "iw1_42",
        "x1": 154,
        "y1": 153,
        "x2": 244,
        "y2": 153
      },
      {
        "id": "iw2_42",
        "x1": 244,
        "y1": 153,
        "x2": 244,
        "y2": 243
      },
      {
        "id": "iw3_42",
        "x1": 154,
        "y1": 243,
        "x2": 244,
        "y2": 243
      }
    ],
    "arrows": [
      {
        "id": "arr_42_1",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_42_2",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 298
          },
          {
            "x": 200,
            "y": 298
          },
          {
            "x": 200,
            "y": 322
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_42_3",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_42_4",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_42_5",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_42_6",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_42_7",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_42_8",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_42_9",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_42_10",
        "type": "straight",
        "startX": 212,
        "startY": 200,
        "endX": 188,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_42_11",
        "type": "straight",
        "startX": 200,
        "startY": 138,
        "endX": 200,
        "endY": 114,
        "dir": "up"
      },
      {
        "id": "arr_42_12",
        "type": "straight",
        "startX": 262,
        "startY": 180,
        "endX": 286,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_42_13",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 43,
    "name": "Labyrinth 43",
    "walls": [
      {
        "id": "w_t1_43",
        "x1": 81,
        "y1": 67,
        "x2": 188,
        "y2": 67
      },
      {
        "id": "w_t2_43",
        "x1": 224,
        "y1": 67,
        "x2": 330,
        "y2": 67
      },
      {
        "id": "w_b1_43",
        "x1": 81,
        "y1": 329,
        "x2": 184,
        "y2": 329
      },
      {
        "id": "w_b2_43",
        "x1": 220,
        "y1": 329,
        "x2": 330,
        "y2": 329
      },
      {
        "id": "w_l1_43",
        "x1": 81,
        "y1": 67,
        "x2": 81,
        "y2": 191
      },
      {
        "id": "w_l2_43",
        "x1": 81,
        "y1": 227,
        "x2": 81,
        "y2": 329
      },
      {
        "id": "w_r1_43",
        "x1": 330,
        "y1": 67,
        "x2": 330,
        "y2": 178
      },
      {
        "id": "w_r2_43",
        "x1": 330,
        "y1": 214,
        "x2": 330,
        "y2": 329
      },
      {
        "id": "iw1_43",
        "x1": 111,
        "y1": 122,
        "x2": 265,
        "y2": 122
      },
      {
        "id": "iw2_43",
        "x1": 146,
        "y1": 274,
        "x2": 300,
        "y2": 274
      }
    ],
    "arrows": [
      {
        "id": "arr_43_1",
        "type": "straight",
        "startX": 150,
        "startY": 200,
        "endX": 174,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_43_2",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_43_3",
        "type": "straight",
        "startX": 298,
        "startY": 200,
        "endX": 322,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_43_4",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_43_5",
        "type": "straight",
        "startX": 226,
        "startY": 200,
        "endX": 250,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_43_6",
        "type": "straight",
        "startX": 72,
        "startY": 316,
        "endX": 72,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_43_7",
        "type": "straight",
        "startX": 188,
        "startY": 200,
        "endX": 212,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_43_8",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_43_9",
        "type": "straight",
        "startX": 96,
        "startY": 200,
        "endX": 120,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_43_10",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 84
          },
          {
            "x": 220,
            "y": 84
          },
          {
            "x": 220,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_43_11",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_43_12",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 44,
    "name": "Labyrinth 44",
    "walls": [
      {
        "id": "w_t1_44",
        "x1": 66,
        "y1": 80,
        "x2": 173,
        "y2": 80
      },
      {
        "id": "w_t2_44",
        "x1": 209,
        "y1": 80,
        "x2": 316,
        "y2": 80
      },
      {
        "id": "w_b1_44",
        "x1": 66,
        "y1": 316,
        "x2": 175,
        "y2": 316
      },
      {
        "id": "w_b2_44",
        "x1": 211,
        "y1": 316,
        "x2": 316,
        "y2": 316
      },
      {
        "id": "w_l1_44",
        "x1": 66,
        "y1": 80,
        "x2": 66,
        "y2": 192
      },
      {
        "id": "w_l2_44",
        "x1": 66,
        "y1": 228,
        "x2": 66,
        "y2": 316
      },
      {
        "id": "w_r1_44",
        "x1": 316,
        "y1": 80,
        "x2": 316,
        "y2": 190
      },
      {
        "id": "w_r2_44",
        "x1": 316,
        "y1": 226,
        "x2": 316,
        "y2": 316
      },
      {
        "id": "iw1_44",
        "x1": 96,
        "y1": 135,
        "x2": 251,
        "y2": 135
      },
      {
        "id": "iw2_44",
        "x1": 131,
        "y1": 261,
        "x2": 286,
        "y2": 261
      }
    ],
    "arrows": [
      {
        "id": "arr_44_1",
        "type": "straight",
        "startX": 328,
        "startY": 192,
        "endX": 328,
        "endY": 168,
        "dir": "up"
      },
      {
        "id": "arr_44_2",
        "type": "straight",
        "startX": 192,
        "startY": 328,
        "endX": 168,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_44_3",
        "type": "straight",
        "startX": 138,
        "startY": 328,
        "endX": 114,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_44_4",
        "type": "straight",
        "startX": 208,
        "startY": 200,
        "endX": 232,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_44_5",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 84
          },
          {
            "x": 200,
            "y": 84
          },
          {
            "x": 200,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_44_6",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_44_7",
        "type": "straight",
        "startX": 328,
        "startY": 250,
        "endX": 328,
        "endY": 226,
        "dir": "up"
      },
      {
        "id": "arr_44_8",
        "type": "straight",
        "startX": 132,
        "startY": 200,
        "endX": 156,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_44_9",
        "type": "straight",
        "startX": 328,
        "startY": 280,
        "endX": 328,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_44_10",
        "type": "straight",
        "startX": 250,
        "startY": 328,
        "endX": 226,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_44_11",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_44_12",
        "type": "straight",
        "startX": 280,
        "startY": 328,
        "endX": 304,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_44_13",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_44_14",
        "type": "straight",
        "startX": 328,
        "startY": 120,
        "endX": 328,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_44_15",
        "type": "straight",
        "startX": 180,
        "startY": 84,
        "endX": 180,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_44_16",
        "type": "straight",
        "startX": 262,
        "startY": 200,
        "endX": 286,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_44_17",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_44_18",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 45,
    "name": "Labyrinth 45",
    "walls": [
      {
        "id": "w_t1_45",
        "x1": 71,
        "y1": 73,
        "x2": 178,
        "y2": 73
      },
      {
        "id": "w_t2_45",
        "x1": 214,
        "y1": 73,
        "x2": 323,
        "y2": 73
      },
      {
        "id": "w_b1_45",
        "x1": 71,
        "y1": 323,
        "x2": 185,
        "y2": 323
      },
      {
        "id": "w_b2_45",
        "x1": 221,
        "y1": 323,
        "x2": 323,
        "y2": 323
      },
      {
        "id": "w_l1_45",
        "x1": 71,
        "y1": 73,
        "x2": 71,
        "y2": 168
      },
      {
        "id": "w_l2_45",
        "x1": 71,
        "y1": 204,
        "x2": 71,
        "y2": 323
      },
      {
        "id": "w_r1_45",
        "x1": 323,
        "y1": 73,
        "x2": 323,
        "y2": 175
      },
      {
        "id": "w_r2_45",
        "x1": 323,
        "y1": 211,
        "x2": 323,
        "y2": 323
      },
      {
        "id": "iw1_45",
        "x1": 101,
        "y1": 128,
        "x2": 258,
        "y2": 128
      },
      {
        "id": "iw2_45",
        "x1": 136,
        "y1": 268,
        "x2": 293,
        "y2": 268
      }
    ],
    "arrows": [
      {
        "id": "arr_45_1",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_45_2",
        "type": "straight",
        "startX": 200,
        "startY": 120,
        "endX": 200,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_45_3",
        "type": "straight",
        "startX": 340,
        "startY": 180,
        "endX": 316,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_45_4",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_45_5",
        "type": "straight",
        "startX": 150,
        "startY": 200,
        "endX": 174,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_45_6",
        "type": "straight",
        "startX": 174,
        "startY": 180,
        "endX": 150,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_45_7",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_45_8",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_45_9",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_45_10",
        "type": "straight",
        "startX": 286,
        "startY": 180,
        "endX": 262,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_45_11",
        "type": "straight",
        "startX": 244,
        "startY": 200,
        "endX": 268,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_45_12",
        "type": "straight",
        "startX": 232,
        "startY": 180,
        "endX": 208,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_45_13",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_45_14",
        "type": "straight",
        "startX": 120,
        "startY": 180,
        "endX": 96,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_45_15",
        "type": "straight",
        "startX": 96,
        "startY": 200,
        "endX": 120,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_45_16",
        "type": "straight",
        "startX": 188,
        "startY": 200,
        "endX": 212,
        "endY": 200,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 46,
    "name": "Labyrinth 46",
    "walls": [
      {
        "id": "w_t1_46",
        "x1": 76,
        "y1": 66,
        "x2": 182,
        "y2": 66
      },
      {
        "id": "w_t2_46",
        "x1": 218,
        "y1": 66,
        "x2": 330,
        "y2": 66
      },
      {
        "id": "w_b1_46",
        "x1": 76,
        "y1": 330,
        "x2": 195,
        "y2": 330
      },
      {
        "id": "w_b2_46",
        "x1": 231,
        "y1": 330,
        "x2": 330,
        "y2": 330
      },
      {
        "id": "w_l1_46",
        "x1": 76,
        "y1": 66,
        "x2": 76,
        "y2": 169
      },
      {
        "id": "w_l2_46",
        "x1": 76,
        "y1": 205,
        "x2": 76,
        "y2": 330
      },
      {
        "id": "w_r1_46",
        "x1": 330,
        "y1": 66,
        "x2": 330,
        "y2": 187
      },
      {
        "id": "w_r2_46",
        "x1": 330,
        "y1": 223,
        "x2": 330,
        "y2": 330
      },
      {
        "id": "iw1_46",
        "x1": 106,
        "y1": 121,
        "x2": 265,
        "y2": 121
      },
      {
        "id": "iw2_46",
        "x1": 141,
        "y1": 275,
        "x2": 300,
        "y2": 275
      }
    ],
    "arrows": [
      {
        "id": "arr_46_1",
        "type": "straight",
        "startX": 168,
        "startY": 200,
        "endX": 192,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_46_2",
        "type": "straight",
        "startX": 120,
        "startY": 180,
        "endX": 96,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_46_3",
        "type": "straight",
        "startX": 96,
        "startY": 200,
        "endX": 120,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_46_4",
        "type": "straight",
        "startX": 208,
        "startY": 200,
        "endX": 232,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_46_5",
        "type": "straight",
        "startX": 298,
        "startY": 200,
        "endX": 322,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_46_6",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 280
          },
          {
            "x": 220,
            "y": 280
          },
          {
            "x": 220,
            "y": 304
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_46_7",
        "type": "straight",
        "startX": 304,
        "startY": 180,
        "endX": 280,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_46_8",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_46_9",
        "type": "straight",
        "startX": 232,
        "startY": 180,
        "endX": 208,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_46_10",
        "type": "straight",
        "startX": 174,
        "startY": 180,
        "endX": 150,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_46_11",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_46_12",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_46_13",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_46_14",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 47,
    "name": "Labyrinth 47",
    "walls": [
      {
        "id": "w_t1_47",
        "x1": 82,
        "y1": 80,
        "x2": 177,
        "y2": 80
      },
      {
        "id": "w_t2_47",
        "x1": 213,
        "y1": 80,
        "x2": 316,
        "y2": 80
      },
      {
        "id": "w_b1_47",
        "x1": 82,
        "y1": 317,
        "x2": 170,
        "y2": 317
      },
      {
        "id": "w_b2_47",
        "x1": 206,
        "y1": 317,
        "x2": 316,
        "y2": 317
      },
      {
        "id": "w_l1_47",
        "x1": 82,
        "y1": 80,
        "x2": 82,
        "y2": 170
      },
      {
        "id": "w_l2_47",
        "x1": 82,
        "y1": 206,
        "x2": 82,
        "y2": 317
      },
      {
        "id": "w_r1_47",
        "x1": 316,
        "y1": 80,
        "x2": 316,
        "y2": 172
      },
      {
        "id": "w_r2_47",
        "x1": 316,
        "y1": 208,
        "x2": 316,
        "y2": 317
      },
      {
        "id": "iw1_47",
        "x1": 154,
        "y1": 115,
        "x2": 154,
        "y2": 282
      },
      {
        "id": "iw2_47",
        "x1": 244,
        "y1": 115,
        "x2": 244,
        "y2": 282
      }
    ],
    "arrows": [
      {
        "id": "arr_47_1",
        "type": "straight",
        "startX": 180,
        "startY": 208,
        "endX": 180,
        "endY": 232,
        "dir": "down"
      },
      {
        "id": "arr_47_2",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 102
          },
          {
            "x": 200,
            "y": 102
          },
          {
            "x": 200,
            "y": 78
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_47_3",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_47_4",
        "type": "straight",
        "startX": 72,
        "startY": 268,
        "endX": 72,
        "endY": 244,
        "dir": "up"
      },
      {
        "id": "arr_47_5",
        "type": "straight",
        "startX": 102,
        "startY": 328,
        "endX": 78,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_47_6",
        "type": "straight",
        "startX": 72,
        "startY": 156,
        "endX": 72,
        "endY": 132,
        "dir": "up"
      },
      {
        "id": "arr_47_7",
        "type": "straight",
        "startX": 328,
        "startY": 322,
        "endX": 328,
        "endY": 298,
        "dir": "up"
      },
      {
        "id": "arr_47_8",
        "type": "straight",
        "startX": 328,
        "startY": 174,
        "endX": 328,
        "endY": 150,
        "dir": "up"
      },
      {
        "id": "arr_47_9",
        "type": "straight",
        "startX": 180,
        "startY": 114,
        "endX": 180,
        "endY": 138,
        "dir": "down"
      },
      {
        "id": "arr_47_10",
        "type": "straight",
        "startX": 340,
        "startY": 328,
        "endX": 316,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_47_11",
        "type": "straight",
        "startX": 138,
        "startY": 180,
        "endX": 114,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_47_12",
        "type": "straight",
        "startX": 200,
        "startY": 192,
        "endX": 200,
        "endY": 168,
        "dir": "up"
      },
      {
        "id": "arr_47_13",
        "type": "straight",
        "startX": 200,
        "startY": 232,
        "endX": 200,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_47_14",
        "type": "straight",
        "startX": 298,
        "startY": 200,
        "endX": 322,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_47_15",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 322
          },
          {
            "x": 72,
            "y": 322
          },
          {
            "x": 72,
            "y": 298
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_47_16",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_47_17",
        "type": "straight",
        "startX": 298,
        "startY": 180,
        "endX": 322,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_47_18",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_47_19",
        "type": "straight",
        "startX": 328,
        "startY": 250,
        "endX": 328,
        "endY": 226,
        "dir": "up"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 48,
    "name": "Labyrinth 48",
    "walls": [
      {
        "id": "w_t1_48",
        "x1": 67,
        "y1": 73,
        "x2": 171,
        "y2": 73
      },
      {
        "id": "w_t2_48",
        "x1": 207,
        "y1": 73,
        "x2": 323,
        "y2": 73
      },
      {
        "id": "w_b1_48",
        "x1": 67,
        "y1": 324,
        "x2": 170,
        "y2": 324
      },
      {
        "id": "w_b2_48",
        "x1": 206,
        "y1": 324,
        "x2": 323,
        "y2": 324
      },
      {
        "id": "w_l1_48",
        "x1": 67,
        "y1": 73,
        "x2": 67,
        "y2": 172
      },
      {
        "id": "w_l2_48",
        "x1": 67,
        "y1": 208,
        "x2": 67,
        "y2": 324
      },
      {
        "id": "w_r1_48",
        "x1": 323,
        "y1": 73,
        "x2": 323,
        "y2": 184
      },
      {
        "id": "w_r2_48",
        "x1": 323,
        "y1": 220,
        "x2": 323,
        "y2": 324
      },
      {
        "id": "iw1_48",
        "x1": 150,
        "y1": 108,
        "x2": 150,
        "y2": 289
      },
      {
        "id": "iw2_48",
        "x1": 240,
        "y1": 108,
        "x2": 240,
        "y2": 289
      }
    ],
    "arrows": [
      {
        "id": "arr_48_1",
        "type": "straight",
        "startX": 298,
        "startY": 200,
        "endX": 322,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_48_2",
        "type": "straight",
        "startX": 180,
        "startY": 96,
        "endX": 180,
        "endY": 120,
        "dir": "down"
      },
      {
        "id": "arr_48_3",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_48_4",
        "type": "straight",
        "startX": 180,
        "startY": 150,
        "endX": 180,
        "endY": 174,
        "dir": "down"
      },
      {
        "id": "arr_48_5",
        "type": "straight",
        "startX": 180,
        "startY": 262,
        "endX": 180,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_48_6",
        "type": "straight",
        "startX": 244,
        "startY": 200,
        "endX": 268,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_48_7",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_48_8",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_48_9",
        "type": "straight",
        "startX": 180,
        "startY": 84,
        "endX": 180,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_48_10",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_48_11",
        "type": "straight",
        "startX": 180,
        "startY": 188,
        "endX": 180,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_48_12",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_48_13",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_48_14",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_48_15",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 49,
    "name": "Labyrinth 49",
    "walls": [
      {
        "id": "w_t1_49",
        "x1": 72,
        "y1": 66,
        "x2": 176,
        "y2": 66
      },
      {
        "id": "w_t2_49",
        "x1": 212,
        "y1": 66,
        "x2": 330,
        "y2": 66
      },
      {
        "id": "w_b1_49",
        "x1": 72,
        "y1": 331,
        "x2": 180,
        "y2": 331
      },
      {
        "id": "w_b2_49",
        "x1": 216,
        "y1": 331,
        "x2": 330,
        "y2": 331
      },
      {
        "id": "w_l1_49",
        "x1": 72,
        "y1": 66,
        "x2": 72,
        "y2": 173
      },
      {
        "id": "w_l2_49",
        "x1": 72,
        "y1": 209,
        "x2": 72,
        "y2": 331
      },
      {
        "id": "w_r1_49",
        "x1": 330,
        "y1": 66,
        "x2": 330,
        "y2": 169
      },
      {
        "id": "w_r2_49",
        "x1": 330,
        "y1": 205,
        "x2": 330,
        "y2": 331
      },
      {
        "id": "iw1_49",
        "x1": 156,
        "y1": 101,
        "x2": 156,
        "y2": 296
      },
      {
        "id": "iw2_49",
        "x1": 246,
        "y1": 101,
        "x2": 246,
        "y2": 296
      }
    ],
    "arrows": [
      {
        "id": "arr_49_1",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 232
          },
          {
            "x": 200,
            "y": 232
          },
          {
            "x": 200,
            "y": 208
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_49_2",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_49_3",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 120
          },
          {
            "x": 200,
            "y": 120
          },
          {
            "x": 200,
            "y": 96
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_49_4",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_49_5",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_49_6",
        "type": "straight",
        "startX": 200,
        "startY": 174,
        "endX": 200,
        "endY": 150,
        "dir": "up"
      },
      {
        "id": "arr_49_7",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 286
          },
          {
            "x": 200,
            "y": 286
          },
          {
            "x": 200,
            "y": 262
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_49_8",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_49_9",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_49_10",
        "type": "straight",
        "startX": 262,
        "startY": 180,
        "endX": 286,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_49_11",
        "type": "straight",
        "startX": 180,
        "startY": 84,
        "endX": 180,
        "endY": 60,
        "dir": "up"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 50,
    "name": "Labyrinth 50",
    "walls": [
      {
        "id": "w_t1_50",
        "x1": 77,
        "y1": 79,
        "x2": 169,
        "y2": 79
      },
      {
        "id": "bg_t_50",
        "x1": 169,
        "y1": 79,
        "x2": 205,
        "y2": 79,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_50",
        "x1": 205,
        "y1": 79,
        "x2": 316,
        "y2": 79
      },
      {
        "id": "w_b1_50",
        "x1": 77,
        "y1": 318,
        "x2": 180,
        "y2": 318
      },
      {
        "id": "w_b2_50",
        "x1": 216,
        "y1": 318,
        "x2": 316,
        "y2": 318
      },
      {
        "id": "w_l1_50",
        "x1": 77,
        "y1": 79,
        "x2": 77,
        "y2": 175
      },
      {
        "id": "w_l2_50",
        "x1": 77,
        "y1": 211,
        "x2": 77,
        "y2": 318
      },
      {
        "id": "w_r1_50",
        "x1": 316,
        "y1": 79,
        "x2": 316,
        "y2": 181
      },
      {
        "id": "w_r2_50",
        "x1": 316,
        "y1": 217,
        "x2": 316,
        "y2": 318
      },
      {
        "id": "iw1_50",
        "x1": 151,
        "y1": 153,
        "x2": 241,
        "y2": 153
      },
      {
        "id": "iw2_50",
        "x1": 241,
        "y1": 153,
        "x2": 241,
        "y2": 243
      },
      {
        "id": "iw3_50",
        "x1": 151,
        "y1": 243,
        "x2": 241,
        "y2": 243
      }
    ],
    "arrows": [
      {
        "id": "arr_50_1",
        "type": "straight",
        "startX": 187,
        "startY": 124,
        "endX": 187,
        "endY": 97,
        "dir": "up"
      },
      {
        "id": "arr_50_2",
        "type": "straight",
        "startX": 328,
        "startY": 120,
        "endX": 328,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_50_3",
        "type": "straight",
        "startX": 78,
        "startY": 328,
        "endX": 102,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_50_4",
        "type": "straight",
        "startX": 328,
        "startY": 188,
        "endX": 328,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_50_5",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_50_6",
        "type": "straight",
        "startX": 328,
        "startY": 174,
        "endX": 328,
        "endY": 150,
        "dir": "up"
      },
      {
        "id": "arr_50_7",
        "type": "straight",
        "startX": 328,
        "startY": 298,
        "endX": 328,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_50_8",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_50_9",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_50_10",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 262
          },
          {
            "x": 200,
            "y": 262
          },
          {
            "x": 200,
            "y": 286
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_50_11",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_50_12",
        "type": "straight",
        "startX": 208,
        "startY": 328,
        "endX": 232,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_50_13",
        "type": "straight",
        "startX": 262,
        "startY": 328,
        "endX": 286,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_50_14",
        "type": "straight",
        "startX": 192,
        "startY": 200,
        "endX": 168,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_50_15",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 316
          },
          {
            "x": 200,
            "y": 316
          },
          {
            "x": 200,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_50_16",
        "type": "straight",
        "startX": 280,
        "startY": 200,
        "endX": 304,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_50_17",
        "type": "straight",
        "startX": 328,
        "startY": 244,
        "endX": 328,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_50_18",
        "type": "straight",
        "startX": 132,
        "startY": 328,
        "endX": 156,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_50_19",
        "type": "straight",
        "startX": 72,
        "startY": 316,
        "endX": 72,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 51,
    "name": "Labyrinth 51",
    "walls": [
      {
        "id": "w_t1_51",
        "x1": 83,
        "y1": 72,
        "x2": 175,
        "y2": 72
      },
      {
        "id": "bg_t_51",
        "x1": 175,
        "y1": 72,
        "x2": 211,
        "y2": 72,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_51",
        "x1": 211,
        "y1": 72,
        "x2": 323,
        "y2": 72
      },
      {
        "id": "w_b1_51",
        "x1": 83,
        "y1": 326,
        "x2": 191,
        "y2": 326
      },
      {
        "id": "w_b2_51",
        "x1": 227,
        "y1": 326,
        "x2": 323,
        "y2": 326
      },
      {
        "id": "w_l1_51",
        "x1": 83,
        "y1": 72,
        "x2": 83,
        "y2": 177
      },
      {
        "id": "w_l2_51",
        "x1": 83,
        "y1": 213,
        "x2": 83,
        "y2": 326
      },
      {
        "id": "w_r1_51",
        "x1": 323,
        "y1": 72,
        "x2": 323,
        "y2": 193
      },
      {
        "id": "w_r2_51",
        "x1": 323,
        "y1": 229,
        "x2": 323,
        "y2": 326
      },
      {
        "id": "iw1_51",
        "x1": 123,
        "y1": 122,
        "x2": 173,
        "y2": 122
      },
      {
        "id": "iw2_51",
        "x1": 233,
        "y1": 276,
        "x2": 283,
        "y2": 276
      }
    ],
    "arrows": [
      {
        "id": "arr_51_1",
        "type": "straight",
        "startX": 193,
        "startY": 117,
        "endX": 193,
        "endY": 90,
        "dir": "up"
      },
      {
        "id": "arr_51_2",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 78
          },
          {
            "x": 72,
            "y": 78
          },
          {
            "x": 72,
            "y": 102
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_51_3",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 168
          },
          {
            "x": 72,
            "y": 168
          },
          {
            "x": 72,
            "y": 192
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_51_4",
        "type": "straight",
        "startX": 286,
        "startY": 200,
        "endX": 262,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_51_5",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_51_6",
        "type": "straight",
        "startX": 156,
        "startY": 200,
        "endX": 132,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_51_7",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_51_8",
        "type": "straight",
        "startX": 232,
        "startY": 200,
        "endX": 208,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_51_9",
        "type": "straight",
        "startX": 72,
        "startY": 262,
        "endX": 72,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_51_10",
        "type": "straight",
        "startX": 316,
        "startY": 220,
        "endX": 340,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_51_11",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_51_12",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_51_13",
        "type": "straight",
        "startX": 220,
        "startY": 316,
        "endX": 220,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_51_14",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_51_15",
        "type": "straight",
        "startX": 72,
        "startY": 208,
        "endX": 72,
        "endY": 232,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 52,
    "name": "Labyrinth 52",
    "walls": [
      {
        "id": "w_t1_52",
        "x1": 68,
        "y1": 65,
        "x2": 170,
        "y2": 65
      },
      {
        "id": "bg_t_52",
        "x1": 170,
        "y1": 65,
        "x2": 206,
        "y2": 65,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_52",
        "x1": 206,
        "y1": 65,
        "x2": 330,
        "y2": 65
      },
      {
        "id": "w_b1_52",
        "x1": 68,
        "y1": 333,
        "x2": 191,
        "y2": 333
      },
      {
        "id": "w_b2_52",
        "x1": 227,
        "y1": 333,
        "x2": 330,
        "y2": 333
      },
      {
        "id": "w_l1_52",
        "x1": 68,
        "y1": 65,
        "x2": 68,
        "y2": 178
      },
      {
        "id": "w_l2_52",
        "x1": 68,
        "y1": 214,
        "x2": 68,
        "y2": 333
      },
      {
        "id": "w_r1_52",
        "x1": 330,
        "y1": 65,
        "x2": 330,
        "y2": 178
      },
      {
        "id": "w_r2_52",
        "x1": 330,
        "y1": 214,
        "x2": 330,
        "y2": 333
      },
      {
        "id": "iw1_52",
        "x1": 103,
        "y1": 154,
        "x2": 295,
        "y2": 154
      },
      {
        "id": "iw2_52",
        "x1": 103,
        "y1": 244,
        "x2": 295,
        "y2": 244
      }
    ],
    "arrows": [
      {
        "id": "arr_52_1",
        "type": "straight",
        "startX": 188,
        "startY": 110,
        "endX": 188,
        "endY": 83,
        "dir": "up"
      },
      {
        "id": "arr_52_2",
        "type": "straight",
        "startX": 168,
        "startY": 200,
        "endX": 192,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_52_3",
        "type": "straight",
        "startX": 114,
        "startY": 200,
        "endX": 138,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_52_4",
        "type": "straight",
        "startX": 298,
        "startY": 200,
        "endX": 322,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_52_5",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_52_6",
        "type": "straight",
        "startX": 244,
        "startY": 200,
        "endX": 268,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_52_7",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 316
          },
          {
            "x": 220,
            "y": 316
          },
          {
            "x": 220,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_52_8",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 53,
    "name": "Labyrinth 53",
    "walls": [
      {
        "id": "w_t1_53",
        "x1": 73,
        "y1": 78,
        "x2": 163,
        "y2": 78
      },
      {
        "id": "w_t2_53",
        "x1": 199,
        "y1": 78,
        "x2": 316,
        "y2": 78
      },
      {
        "id": "w_b1_53",
        "x1": 73,
        "y1": 320,
        "x2": 164,
        "y2": 320
      },
      {
        "id": "w_b2_53",
        "x1": 200,
        "y1": 320,
        "x2": 316,
        "y2": 320
      },
      {
        "id": "w_l1_53",
        "x1": 73,
        "y1": 78,
        "x2": 73,
        "y2": 180
      },
      {
        "id": "w_l2_53",
        "x1": 73,
        "y1": 216,
        "x2": 73,
        "y2": 320
      },
      {
        "id": "w_r1_53",
        "x1": 316,
        "y1": 78,
        "x2": 316,
        "y2": 190
      },
      {
        "id": "bg_r_53",
        "x1": 316,
        "y1": 190,
        "x2": 316,
        "y2": 226,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_53",
        "x1": 316,
        "y1": 226,
        "x2": 316,
        "y2": 320
      },
      {
        "id": "iw1_53",
        "x1": 118,
        "y1": 199,
        "x2": 169,
        "y2": 199
      },
      {
        "id": "iw2_53",
        "x1": 219,
        "y1": 199,
        "x2": 271,
        "y2": 199
      },
      {
        "id": "iw3_53",
        "x1": 194,
        "y1": 123,
        "x2": 194,
        "y2": 174
      },
      {
        "id": "iw4_53",
        "x1": 194,
        "y1": 224,
        "x2": 194,
        "y2": 275
      }
    ],
    "arrows": [
      {
        "id": "arr_53_1",
        "type": "straight",
        "startX": 271,
        "startY": 208,
        "endX": 298,
        "endY": 208,
        "dir": "right"
      },
      {
        "id": "arr_53_2",
        "type": "straight",
        "startX": 180,
        "startY": 244,
        "endX": 180,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_53_3",
        "type": "straight",
        "startX": 328,
        "startY": 168,
        "endX": 328,
        "endY": 192,
        "dir": "down"
      },
      {
        "id": "arr_53_4",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_53_5",
        "type": "straight",
        "startX": 180,
        "startY": 188,
        "endX": 180,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_53_6",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_53_7",
        "type": "straight",
        "startX": 180,
        "startY": 78,
        "endX": 180,
        "endY": 102,
        "dir": "down"
      },
      {
        "id": "arr_53_8",
        "type": "straight",
        "startX": 328,
        "startY": 244,
        "endX": 328,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_53_9",
        "type": "straight",
        "startX": 298,
        "startY": 72,
        "endX": 322,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_53_10",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_53_11",
        "type": "straight",
        "startX": 328,
        "startY": 120,
        "endX": 328,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_53_12",
        "type": "straight",
        "startX": 180,
        "startY": 150,
        "endX": 180,
        "endY": 174,
        "dir": "down"
      },
      {
        "id": "arr_53_13",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_53_14",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 54,
    "name": "Labyrinth 54",
    "walls": [
      {
        "id": "w_t1_54",
        "x1": 78,
        "y1": 71,
        "x2": 194,
        "y2": 71
      },
      {
        "id": "w_t2_54",
        "x1": 230,
        "y1": 71,
        "x2": 323,
        "y2": 71
      },
      {
        "id": "w_b1_54",
        "x1": 78,
        "y1": 327,
        "x2": 175,
        "y2": 327
      },
      {
        "id": "w_b2_54",
        "x1": 211,
        "y1": 327,
        "x2": 323,
        "y2": 327
      },
      {
        "id": "w_l1_54",
        "x1": 78,
        "y1": 71,
        "x2": 78,
        "y2": 181
      },
      {
        "id": "w_l2_54",
        "x1": 78,
        "y1": 217,
        "x2": 78,
        "y2": 327
      },
      {
        "id": "w_r1_54",
        "x1": 323,
        "y1": 71,
        "x2": 323,
        "y2": 175
      },
      {
        "id": "bg_r_54",
        "x1": 323,
        "y1": 175,
        "x2": 323,
        "y2": 211,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_54",
        "x1": 323,
        "y1": 211,
        "x2": 323,
        "y2": 327
      },
      {
        "id": "iw1_54",
        "x1": 108,
        "y1": 126,
        "x2": 258,
        "y2": 126
      },
      {
        "id": "iw2_54",
        "x1": 143,
        "y1": 272,
        "x2": 293,
        "y2": 272
      }
    ],
    "arrows": [
      {
        "id": "arr_54_1",
        "type": "straight",
        "startX": 278,
        "startY": 193,
        "endX": 305,
        "endY": 193,
        "dir": "right"
      },
      {
        "id": "arr_54_2",
        "type": "straight",
        "startX": 232,
        "startY": 200,
        "endX": 208,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_54_3",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 84
          },
          {
            "x": 220,
            "y": 84
          },
          {
            "x": 220,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_54_4",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_54_5",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_54_6",
        "type": "straight",
        "startX": 72,
        "startY": 316,
        "endX": 72,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_54_7",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_54_8",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_54_9",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 280
          },
          {
            "x": 200,
            "y": 280
          },
          {
            "x": 200,
            "y": 304
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_54_10",
        "type": "straight",
        "startX": 286,
        "startY": 200,
        "endX": 262,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_54_11",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_54_12",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_54_13",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 55,
    "name": "Labyrinth 55",
    "walls": [
      {
        "id": "w_t1_55",
        "x1": 84,
        "y1": 84,
        "x2": 199,
        "y2": 84
      },
      {
        "id": "w_t2_55",
        "x1": 235,
        "y1": 84,
        "x2": 330,
        "y2": 84
      },
      {
        "id": "w_b1_55",
        "x1": 84,
        "y1": 334,
        "x2": 186,
        "y2": 334
      },
      {
        "id": "w_b2_55",
        "x1": 222,
        "y1": 334,
        "x2": 330,
        "y2": 334
      },
      {
        "id": "w_l1_55",
        "x1": 84,
        "y1": 84,
        "x2": 84,
        "y2": 192
      },
      {
        "id": "w_l2_55",
        "x1": 84,
        "y1": 228,
        "x2": 84,
        "y2": 334
      },
      {
        "id": "w_r1_55",
        "x1": 330,
        "y1": 84,
        "x2": 330,
        "y2": 197
      },
      {
        "id": "bg_r_55",
        "x1": 330,
        "y1": 197,
        "x2": 330,
        "y2": 233,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_55",
        "x1": 330,
        "y1": 233,
        "x2": 330,
        "y2": 334
      },
      {
        "id": "iw1_55",
        "x1": 162,
        "y1": 164,
        "x2": 252,
        "y2": 164
      },
      {
        "id": "iw2_55",
        "x1": 252,
        "y1": 164,
        "x2": 252,
        "y2": 254
      },
      {
        "id": "iw3_55",
        "x1": 162,
        "y1": 254,
        "x2": 252,
        "y2": 254
      }
    ],
    "arrows": [
      {
        "id": "arr_55_1",
        "type": "straight",
        "startX": 285,
        "startY": 215,
        "endX": 312,
        "endY": 215,
        "dir": "right"
      },
      {
        "id": "arr_55_2",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 340
          },
          {
            "x": 72,
            "y": 340
          },
          {
            "x": 72,
            "y": 316
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_55_3",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 156
          },
          {
            "x": 220,
            "y": 156
          },
          {
            "x": 220,
            "y": 132
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_55_4",
        "type": "straight",
        "startX": 212,
        "startY": 72,
        "endX": 188,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_55_5",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_55_6",
        "type": "straight",
        "startX": 102,
        "startY": 220,
        "endX": 78,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_55_7",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 156
          },
          {
            "x": 72,
            "y": 156
          },
          {
            "x": 72,
            "y": 132
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_55_8",
        "type": "straight",
        "startX": 304,
        "startY": 72,
        "endX": 280,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_55_9",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_55_10",
        "type": "straight",
        "startX": 220,
        "startY": 102,
        "endX": 220,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_55_11",
        "type": "straight",
        "startX": 156,
        "startY": 72,
        "endX": 132,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_55_12",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_55_13",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 286
          },
          {
            "x": 72,
            "y": 286
          },
          {
            "x": 72,
            "y": 262
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_55_14",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 56,
    "name": "Labyrinth 56",
    "walls": [
      {
        "id": "w_t1_56",
        "x1": 69,
        "y1": 77,
        "x2": 183,
        "y2": 77
      },
      {
        "id": "bg_t_56",
        "x1": 183,
        "y1": 77,
        "x2": 219,
        "y2": 77,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_56",
        "x1": 219,
        "y1": 77,
        "x2": 316,
        "y2": 77
      },
      {
        "id": "w_b1_56",
        "x1": 69,
        "y1": 321,
        "x2": 175,
        "y2": 321
      },
      {
        "id": "w_b2_56",
        "x1": 211,
        "y1": 321,
        "x2": 316,
        "y2": 321
      },
      {
        "id": "w_l1_56",
        "x1": 69,
        "y1": 77,
        "x2": 69,
        "y2": 184
      },
      {
        "id": "w_l2_56",
        "x1": 69,
        "y1": 220,
        "x2": 69,
        "y2": 321
      },
      {
        "id": "w_r1_56",
        "x1": 316,
        "y1": 77,
        "x2": 316,
        "y2": 172
      },
      {
        "id": "w_r2_56",
        "x1": 316,
        "y1": 208,
        "x2": 316,
        "y2": 321
      },
      {
        "id": "iw1_56",
        "x1": 109,
        "y1": 169,
        "x2": 276,
        "y2": 169
      },
      {
        "id": "iw2_56",
        "x1": 192,
        "y1": 169,
        "x2": 192,
        "y2": 281
      }
    ],
    "arrows": [
      {
        "id": "arr_56_1",
        "type": "straight",
        "startX": 201,
        "startY": 122,
        "endX": 201,
        "endY": 95,
        "dir": "up"
      },
      {
        "id": "arr_56_2",
        "type": "straight",
        "startX": 328,
        "startY": 102,
        "endX": 328,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_56_3",
        "type": "straight",
        "startX": 328,
        "startY": 114,
        "endX": 328,
        "endY": 138,
        "dir": "down"
      },
      {
        "id": "arr_56_4",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_56_5",
        "type": "straight",
        "startX": 328,
        "startY": 226,
        "endX": 328,
        "endY": 250,
        "dir": "down"
      },
      {
        "id": "arr_56_6",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_56_7",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_56_8",
        "type": "straight",
        "startX": 298,
        "startY": 200,
        "endX": 322,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_56_9",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_56_10",
        "type": "straight",
        "startX": 298,
        "startY": 180,
        "endX": 322,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_56_11",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_56_12",
        "type": "straight",
        "startX": 200,
        "startY": 262,
        "endX": 200,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_56_13",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_56_14",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 57,
    "name": "Labyrinth 57",
    "walls": [
      {
        "id": "w_t1_57",
        "x1": 74,
        "y1": 70,
        "x2": 187,
        "y2": 70
      },
      {
        "id": "bg_t_57",
        "x1": 187,
        "y1": 70,
        "x2": 223,
        "y2": 70,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_57",
        "x1": 223,
        "y1": 70,
        "x2": 323,
        "y2": 70
      },
      {
        "id": "w_b1_57",
        "x1": 74,
        "y1": 328,
        "x2": 186,
        "y2": 328
      },
      {
        "id": "w_b2_57",
        "x1": 222,
        "y1": 328,
        "x2": 323,
        "y2": 328
      },
      {
        "id": "w_l1_57",
        "x1": 74,
        "y1": 70,
        "x2": 74,
        "y2": 185
      },
      {
        "id": "w_l2_57",
        "x1": 74,
        "y1": 221,
        "x2": 74,
        "y2": 328
      },
      {
        "id": "w_r1_57",
        "x1": 323,
        "y1": 70,
        "x2": 323,
        "y2": 184
      },
      {
        "id": "w_r2_57",
        "x1": 323,
        "y1": 220,
        "x2": 323,
        "y2": 328
      },
      {
        "id": "iw1_57",
        "x1": 163,
        "y1": 164,
        "x2": 233,
        "y2": 164
      },
      {
        "id": "iw2_57",
        "x1": 233,
        "y1": 164,
        "x2": 233,
        "y2": 234
      },
      {
        "id": "iw3_57",
        "x1": 163,
        "y1": 234,
        "x2": 233,
        "y2": 234
      }
    ],
    "arrows": [
      {
        "id": "arr_57_1",
        "type": "straight",
        "startX": 205,
        "startY": 115,
        "endX": 205,
        "endY": 88,
        "dir": "up"
      },
      {
        "id": "arr_57_2",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_57_3",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_57_4",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_57_5",
        "type": "straight",
        "startX": 200,
        "startY": 262,
        "endX": 200,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_57_6",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_57_7",
        "type": "straight",
        "startX": 192,
        "startY": 200,
        "endX": 168,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_57_8",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_57_9",
        "type": "straight",
        "startX": 244,
        "startY": 200,
        "endX": 268,
        "endY": 200,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 58,
    "name": "Labyrinth 58",
    "walls": [
      {
        "id": "w_t1_58",
        "x1": 79,
        "y1": 83,
        "x2": 192,
        "y2": 83
      },
      {
        "id": "bg_t_58",
        "x1": 192,
        "y1": 83,
        "x2": 228,
        "y2": 83,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_58",
        "x1": 228,
        "y1": 83,
        "x2": 330,
        "y2": 83
      },
      {
        "id": "w_b1_58",
        "x1": 79,
        "y1": 335,
        "x2": 196,
        "y2": 335
      },
      {
        "id": "w_b2_58",
        "x1": 232,
        "y1": 335,
        "x2": 330,
        "y2": 335
      },
      {
        "id": "w_l1_58",
        "x1": 79,
        "y1": 83,
        "x2": 79,
        "y2": 196
      },
      {
        "id": "w_l2_58",
        "x1": 79,
        "y1": 232,
        "x2": 79,
        "y2": 335
      },
      {
        "id": "w_r1_58",
        "x1": 330,
        "y1": 83,
        "x2": 330,
        "y2": 179
      },
      {
        "id": "w_r2_58",
        "x1": 330,
        "y1": 215,
        "x2": 330,
        "y2": 335
      },
      {
        "id": "iw1_58",
        "x1": 159,
        "y1": 118,
        "x2": 159,
        "y2": 300
      },
      {
        "id": "iw2_58",
        "x1": 249,
        "y1": 118,
        "x2": 249,
        "y2": 300
      }
    ],
    "arrows": [
      {
        "id": "arr_58_1",
        "type": "straight",
        "startX": 210,
        "startY": 128,
        "endX": 210,
        "endY": 101,
        "dir": "up"
      },
      {
        "id": "arr_58_2",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_58_3",
        "type": "straight",
        "startX": 280,
        "startY": 72,
        "endX": 304,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_58_4",
        "type": "straight",
        "startX": 220,
        "startY": 226,
        "endX": 220,
        "endY": 250,
        "dir": "down"
      },
      {
        "id": "arr_58_5",
        "type": "straight",
        "startX": 226,
        "startY": 72,
        "endX": 250,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_58_6",
        "type": "straight",
        "startX": 298,
        "startY": 200,
        "endX": 322,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_58_7",
        "type": "straight",
        "startX": 212,
        "startY": 72,
        "endX": 188,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_58_8",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 150
          },
          {
            "x": 220,
            "y": 150
          },
          {
            "x": 220,
            "y": 174
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_58_9",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 280
          },
          {
            "x": 220,
            "y": 280
          },
          {
            "x": 220,
            "y": 304
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_58_10",
        "type": "straight",
        "startX": 174,
        "startY": 72,
        "endX": 150,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_58_11",
        "type": "straight",
        "startX": 120,
        "startY": 220,
        "endX": 96,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_58_12",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 188
          },
          {
            "x": 220,
            "y": 188
          },
          {
            "x": 220,
            "y": 212
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_58_13",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 59,
    "name": "Labyrinth 59",
    "walls": [
      {
        "id": "w_t1_59",
        "x1": 65,
        "y1": 76,
        "x2": 177,
        "y2": 76
      },
      {
        "id": "w_t2_59",
        "x1": 213,
        "y1": 76,
        "x2": 316,
        "y2": 76
      },
      {
        "id": "w_b1_59",
        "x1": 65,
        "y1": 322,
        "x2": 160,
        "y2": 322
      },
      {
        "id": "w_b2_59",
        "x1": 196,
        "y1": 322,
        "x2": 316,
        "y2": 322
      },
      {
        "id": "w_l1_59",
        "x1": 65,
        "y1": 76,
        "x2": 65,
        "y2": 188
      },
      {
        "id": "w_l2_59",
        "x1": 65,
        "y1": 224,
        "x2": 65,
        "y2": 322
      },
      {
        "id": "w_r1_59",
        "x1": 316,
        "y1": 76,
        "x2": 316,
        "y2": 181
      },
      {
        "id": "bg_r_59",
        "x1": 316,
        "y1": 181,
        "x2": 316,
        "y2": 217,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_59",
        "x1": 316,
        "y1": 217,
        "x2": 316,
        "y2": 322
      },
      {
        "id": "iw1_59",
        "x1": 95,
        "y1": 131,
        "x2": 251,
        "y2": 131
      },
      {
        "id": "iw2_59",
        "x1": 130,
        "y1": 267,
        "x2": 286,
        "y2": 267
      }
    ],
    "arrows": [
      {
        "id": "arr_59_1",
        "type": "straight",
        "startX": 271,
        "startY": 199,
        "endX": 298,
        "endY": 199,
        "dir": "right"
      },
      {
        "id": "arr_59_2",
        "type": "straight",
        "startX": 328,
        "startY": 114,
        "endX": 328,
        "endY": 138,
        "dir": "down"
      },
      {
        "id": "arr_59_3",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_59_4",
        "type": "straight",
        "startX": 328,
        "startY": 226,
        "endX": 328,
        "endY": 250,
        "dir": "down"
      },
      {
        "id": "arr_59_5",
        "type": "straight",
        "startX": 180,
        "startY": 280,
        "endX": 180,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_59_6",
        "type": "straight",
        "startX": 200,
        "startY": 102,
        "endX": 200,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_59_7",
        "type": "straight",
        "startX": 328,
        "startY": 188,
        "endX": 328,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_59_8",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_59_9",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_59_10",
        "type": "straight",
        "startX": 268,
        "startY": 200,
        "endX": 244,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_59_11",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_59_12",
        "type": "straight",
        "startX": 212,
        "startY": 200,
        "endX": 188,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 60,
    "name": "Labyrinth 60",
    "walls": [
      {
        "id": "w_t1_60",
        "x1": 70,
        "y1": 69,
        "x2": 181,
        "y2": 69
      },
      {
        "id": "w_t2_60",
        "x1": 217,
        "y1": 69,
        "x2": 323,
        "y2": 69
      },
      {
        "id": "w_b1_60",
        "x1": 70,
        "y1": 329,
        "x2": 171,
        "y2": 329
      },
      {
        "id": "w_b2_60",
        "x1": 207,
        "y1": 329,
        "x2": 323,
        "y2": 329
      },
      {
        "id": "w_l1_60",
        "x1": 70,
        "y1": 69,
        "x2": 70,
        "y2": 189
      },
      {
        "id": "w_l2_60",
        "x1": 70,
        "y1": 225,
        "x2": 70,
        "y2": 329
      },
      {
        "id": "w_r1_60",
        "x1": 323,
        "y1": 69,
        "x2": 323,
        "y2": 192
      },
      {
        "id": "bg_r_60",
        "x1": 323,
        "y1": 192,
        "x2": 323,
        "y2": 228,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_60",
        "x1": 323,
        "y1": 228,
        "x2": 323,
        "y2": 329
      },
      {
        "id": "iw1_60",
        "x1": 110,
        "y1": 119,
        "x2": 160,
        "y2": 119
      },
      {
        "id": "iw2_60",
        "x1": 233,
        "y1": 279,
        "x2": 283,
        "y2": 279
      }
    ],
    "arrows": [
      {
        "id": "arr_60_1",
        "type": "straight",
        "startX": 278,
        "startY": 210,
        "endX": 305,
        "endY": 210,
        "dir": "right"
      },
      {
        "id": "arr_60_2",
        "type": "straight",
        "startX": 200,
        "startY": 138,
        "endX": 200,
        "endY": 114,
        "dir": "up"
      },
      {
        "id": "arr_60_3",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_60_4",
        "type": "straight",
        "startX": 156,
        "startY": 200,
        "endX": 132,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_60_5",
        "type": "straight",
        "startX": 200,
        "startY": 250,
        "endX": 200,
        "endY": 226,
        "dir": "up"
      },
      {
        "id": "arr_60_6",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_60_7",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_60_8",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_60_9",
        "type": "straight",
        "startX": 200,
        "startY": 212,
        "endX": 200,
        "endY": 188,
        "dir": "up"
      },
      {
        "id": "arr_60_10",
        "type": "straight",
        "startX": 286,
        "startY": 200,
        "endX": 262,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_60_11",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_60_12",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_60_13",
        "type": "straight",
        "startX": 200,
        "startY": 304,
        "endX": 200,
        "endY": 280,
        "dir": "up"
      },
      {
        "id": "arr_60_14",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 61,
    "name": "Labyrinth 61",
    "walls": [
      {
        "id": "w_t1_61",
        "x1": 75,
        "y1": 83,
        "x2": 186,
        "y2": 83
      },
      {
        "id": "w_t2_61",
        "x1": 222,
        "y1": 83,
        "x2": 330,
        "y2": 83
      },
      {
        "id": "w_b1_61",
        "x1": 75,
        "y1": 317,
        "x2": 181,
        "y2": 317
      },
      {
        "id": "w_b2_61",
        "x1": 217,
        "y1": 317,
        "x2": 330,
        "y2": 317
      },
      {
        "id": "w_l1_61",
        "x1": 75,
        "y1": 83,
        "x2": 75,
        "y2": 191
      },
      {
        "id": "w_l2_61",
        "x1": 75,
        "y1": 227,
        "x2": 75,
        "y2": 317
      },
      {
        "id": "w_r1_61",
        "x1": 330,
        "y1": 83,
        "x2": 330,
        "y2": 179
      },
      {
        "id": "bg_r_61",
        "x1": 330,
        "y1": 179,
        "x2": 330,
        "y2": 215,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_61",
        "x1": 330,
        "y1": 215,
        "x2": 330,
        "y2": 317
      },
      {
        "id": "iw1_61",
        "x1": 110,
        "y1": 155,
        "x2": 295,
        "y2": 155
      },
      {
        "id": "iw2_61",
        "x1": 110,
        "y1": 245,
        "x2": 295,
        "y2": 245
      }
    ],
    "arrows": [
      {
        "id": "arr_61_1",
        "type": "straight",
        "startX": 285,
        "startY": 197,
        "endX": 312,
        "endY": 197,
        "dir": "right"
      },
      {
        "id": "arr_61_2",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_61_3",
        "type": "straight",
        "startX": 286,
        "startY": 328,
        "endX": 262,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_61_4",
        "type": "straight",
        "startX": 286,
        "startY": 72,
        "endX": 262,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_61_5",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_61_6",
        "type": "straight",
        "startX": 156,
        "startY": 72,
        "endX": 132,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_61_7",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_61_8",
        "type": "straight",
        "startX": 138,
        "startY": 328,
        "endX": 114,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_61_9",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_61_10",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_61_11",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_61_12",
        "type": "straight",
        "startX": 298,
        "startY": 72,
        "endX": 322,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_61_13",
        "type": "straight",
        "startX": 200,
        "startY": 138,
        "endX": 200,
        "endY": 114,
        "dir": "up"
      },
      {
        "id": "arr_61_14",
        "type": "straight",
        "startX": 192,
        "startY": 328,
        "endX": 168,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_61_15",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 62,
    "name": "Labyrinth 62",
    "walls": [
      {
        "id": "w_t1_62",
        "x1": 80,
        "y1": 76,
        "x2": 180,
        "y2": 76
      },
      {
        "id": "w_t2_62",
        "x1": 216,
        "y1": 76,
        "x2": 316,
        "y2": 76
      },
      {
        "id": "w_b1_62",
        "x1": 80,
        "y1": 324,
        "x2": 181,
        "y2": 324
      },
      {
        "id": "w_b2_62",
        "x1": 217,
        "y1": 324,
        "x2": 316,
        "y2": 324
      },
      {
        "id": "w_l1_62",
        "x1": 80,
        "y1": 76,
        "x2": 80,
        "y2": 193
      },
      {
        "id": "w_l2_62",
        "x1": 80,
        "y1": 229,
        "x2": 80,
        "y2": 324
      },
      {
        "id": "w_r1_62",
        "x1": 316,
        "y1": 76,
        "x2": 316,
        "y2": 190
      },
      {
        "id": "bg_r_62",
        "x1": 316,
        "y1": 190,
        "x2": 316,
        "y2": 226,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_62",
        "x1": 316,
        "y1": 226,
        "x2": 316,
        "y2": 324
      },
      {
        "id": "iw1_62",
        "x1": 125,
        "y1": 200,
        "x2": 173,
        "y2": 200
      },
      {
        "id": "iw2_62",
        "x1": 223,
        "y1": 200,
        "x2": 271,
        "y2": 200
      },
      {
        "id": "iw3_62",
        "x1": 198,
        "y1": 121,
        "x2": 198,
        "y2": 175
      },
      {
        "id": "iw4_62",
        "x1": 198,
        "y1": 225,
        "x2": 198,
        "y2": 279
      }
    ],
    "arrows": [
      {
        "id": "arr_62_1",
        "type": "straight",
        "startX": 271,
        "startY": 208,
        "endX": 298,
        "endY": 208,
        "dir": "right"
      },
      {
        "id": "arr_62_2",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_62_3",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_62_4",
        "type": "straight",
        "startX": 298,
        "startY": 72,
        "endX": 322,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_62_5",
        "type": "straight",
        "startX": 298,
        "startY": 328,
        "endX": 322,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_62_6",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_62_7",
        "type": "straight",
        "startX": 328,
        "startY": 280,
        "endX": 328,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_62_8",
        "type": "straight",
        "startX": 328,
        "startY": 226,
        "endX": 328,
        "endY": 250,
        "dir": "down"
      },
      {
        "id": "arr_62_9",
        "type": "straight",
        "startX": 328,
        "startY": 188,
        "endX": 328,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_62_10",
        "type": "straight",
        "startX": 72,
        "startY": 316,
        "endX": 72,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_62_11",
        "type": "straight",
        "startX": 328,
        "startY": 120,
        "endX": 328,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_62_12",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_62_13",
        "type": "straight",
        "startX": 328,
        "startY": 150,
        "endX": 328,
        "endY": 174,
        "dir": "down"
      },
      {
        "id": "arr_62_14",
        "type": "straight",
        "startX": 200,
        "startY": 102,
        "endX": 200,
        "endY": 78,
        "dir": "up"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 63,
    "name": "Labyrinth 63",
    "walls": [
      {
        "id": "w_t1_63",
        "x1": 66,
        "y1": 69,
        "x2": 175,
        "y2": 69
      },
      {
        "id": "bg_t_63",
        "x1": 175,
        "y1": 69,
        "x2": 211,
        "y2": 69,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_63",
        "x1": 211,
        "y1": 69,
        "x2": 323,
        "y2": 69
      },
      {
        "id": "w_b1_63",
        "x1": 66,
        "y1": 331,
        "x2": 182,
        "y2": 331
      },
      {
        "id": "w_b2_63",
        "x1": 218,
        "y1": 331,
        "x2": 323,
        "y2": 331
      },
      {
        "id": "w_l1_63",
        "x1": 66,
        "y1": 69,
        "x2": 66,
        "y2": 194
      },
      {
        "id": "w_l2_63",
        "x1": 66,
        "y1": 230,
        "x2": 66,
        "y2": 331
      },
      {
        "id": "w_r1_63",
        "x1": 323,
        "y1": 69,
        "x2": 323,
        "y2": 176
      },
      {
        "id": "w_r2_63",
        "x1": 323,
        "y1": 212,
        "x2": 323,
        "y2": 331
      },
      {
        "id": "iw1_63",
        "x1": 149,
        "y1": 104,
        "x2": 149,
        "y2": 296
      },
      {
        "id": "iw2_63",
        "x1": 239,
        "y1": 104,
        "x2": 239,
        "y2": 296
      }
    ],
    "arrows": [
      {
        "id": "arr_63_1",
        "type": "straight",
        "startX": 193,
        "startY": 114,
        "endX": 193,
        "endY": 87,
        "dir": "up"
      },
      {
        "id": "arr_63_2",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_63_3",
        "type": "straight",
        "startX": 200,
        "startY": 226,
        "endX": 200,
        "endY": 250,
        "dir": "down"
      },
      {
        "id": "arr_63_4",
        "type": "straight",
        "startX": 138,
        "startY": 220,
        "endX": 114,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_63_5",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_63_6",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_63_7",
        "type": "straight",
        "startX": 298,
        "startY": 200,
        "endX": 322,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_63_8",
        "type": "straight",
        "startX": 200,
        "startY": 150,
        "endX": 200,
        "endY": 174,
        "dir": "down"
      },
      {
        "id": "arr_63_9",
        "type": "straight",
        "startX": 200,
        "startY": 188,
        "endX": 200,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_63_10",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_63_11",
        "type": "straight",
        "startX": 244,
        "startY": 200,
        "endX": 268,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_63_12",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_63_13",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 64,
    "name": "Labyrinth 64",
    "walls": [
      {
        "id": "w_t1_64",
        "x1": 71,
        "y1": 82,
        "x2": 180,
        "y2": 82
      },
      {
        "id": "bg_t_64",
        "x1": 180,
        "y1": 82,
        "x2": 216,
        "y2": 82,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_64",
        "x1": 216,
        "y1": 82,
        "x2": 330,
        "y2": 82
      },
      {
        "id": "w_b1_64",
        "x1": 71,
        "y1": 318,
        "x2": 192,
        "y2": 318
      },
      {
        "id": "w_b2_64",
        "x1": 228,
        "y1": 318,
        "x2": 330,
        "y2": 318
      },
      {
        "id": "w_l1_64",
        "x1": 71,
        "y1": 82,
        "x2": 71,
        "y2": 169
      },
      {
        "id": "w_l2_64",
        "x1": 71,
        "y1": 205,
        "x2": 71,
        "y2": 318
      },
      {
        "id": "w_r1_64",
        "x1": 330,
        "y1": 82,
        "x2": 330,
        "y2": 187
      },
      {
        "id": "w_r2_64",
        "x1": 330,
        "y1": 223,
        "x2": 330,
        "y2": 318
      },
      {
        "id": "iw1_64",
        "x1": 155,
        "y1": 155,
        "x2": 245,
        "y2": 155
      },
      {
        "id": "iw2_64",
        "x1": 245,
        "y1": 155,
        "x2": 245,
        "y2": 245
      },
      {
        "id": "iw3_64",
        "x1": 155,
        "y1": 245,
        "x2": 245,
        "y2": 245
      }
    ],
    "arrows": [
      {
        "id": "arr_64_1",
        "type": "straight",
        "startX": 198,
        "startY": 127,
        "endX": 198,
        "endY": 100,
        "dir": "up"
      },
      {
        "id": "arr_64_2",
        "type": "straight",
        "startX": 96,
        "startY": 328,
        "endX": 120,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_64_3",
        "type": "straight",
        "startX": 174,
        "startY": 180,
        "endX": 150,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_64_4",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_64_5",
        "type": "straight",
        "startX": 102,
        "startY": 72,
        "endX": 78,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_64_6",
        "type": "straight",
        "startX": 250,
        "startY": 72,
        "endX": 226,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_64_7",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_64_8",
        "type": "straight",
        "startX": 280,
        "startY": 200,
        "endX": 304,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_64_9",
        "type": "straight",
        "startX": 220,
        "startY": 316,
        "endX": 220,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_64_10",
        "type": "straight",
        "startX": 244,
        "startY": 328,
        "endX": 268,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_64_11",
        "type": "straight",
        "startX": 262,
        "startY": 72,
        "endX": 286,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_64_12",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_64_13",
        "type": "straight",
        "startX": 168,
        "startY": 328,
        "endX": 192,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_64_14",
        "type": "straight",
        "startX": 212,
        "startY": 180,
        "endX": 188,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_64_15",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_64_16",
        "type": "straight",
        "startX": 156,
        "startY": 72,
        "endX": 132,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_64_17",
        "type": "straight",
        "startX": 212,
        "startY": 72,
        "endX": 188,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_64_18",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 65,
    "name": "Labyrinth 65",
    "walls": [
      {
        "id": "w_t1_65",
        "x1": 76,
        "y1": 75,
        "x2": 174,
        "y2": 75
      },
      {
        "id": "bg_t_65",
        "x1": 174,
        "y1": 75,
        "x2": 210,
        "y2": 75,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_65",
        "x1": 210,
        "y1": 75,
        "x2": 316,
        "y2": 75
      },
      {
        "id": "w_b1_65",
        "x1": 76,
        "y1": 325,
        "x2": 166,
        "y2": 325
      },
      {
        "id": "w_b2_65",
        "x1": 202,
        "y1": 325,
        "x2": 316,
        "y2": 325
      },
      {
        "id": "w_l1_65",
        "x1": 76,
        "y1": 75,
        "x2": 76,
        "y2": 171
      },
      {
        "id": "w_l2_65",
        "x1": 76,
        "y1": 207,
        "x2": 76,
        "y2": 325
      },
      {
        "id": "w_r1_65",
        "x1": 316,
        "y1": 75,
        "x2": 316,
        "y2": 173
      },
      {
        "id": "w_r2_65",
        "x1": 316,
        "y1": 209,
        "x2": 316,
        "y2": 325
      },
      {
        "id": "iw1_65",
        "x1": 116,
        "y1": 170,
        "x2": 276,
        "y2": 170
      },
      {
        "id": "iw2_65",
        "x1": 196,
        "y1": 170,
        "x2": 196,
        "y2": 285
      }
    ],
    "arrows": [
      {
        "id": "arr_65_1",
        "type": "straight",
        "startX": 192,
        "startY": 120,
        "endX": 192,
        "endY": 93,
        "dir": "up"
      },
      {
        "id": "arr_65_2",
        "type": "straight",
        "startX": 328,
        "startY": 168,
        "endX": 328,
        "endY": 192,
        "dir": "down"
      },
      {
        "id": "arr_65_3",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_65_4",
        "type": "straight",
        "startX": 328,
        "startY": 262,
        "endX": 328,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_65_5",
        "type": "straight",
        "startX": 180,
        "startY": 226,
        "endX": 180,
        "endY": 250,
        "dir": "down"
      },
      {
        "id": "arr_65_6",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_65_7",
        "type": "straight",
        "startX": 328,
        "startY": 60,
        "endX": 328,
        "endY": 84,
        "dir": "down"
      },
      {
        "id": "arr_65_8",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_65_9",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_65_10",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_65_11",
        "type": "straight",
        "startX": 328,
        "startY": 114,
        "endX": 328,
        "endY": 138,
        "dir": "down"
      },
      {
        "id": "arr_65_12",
        "type": "straight",
        "startX": 180,
        "startY": 188,
        "endX": 180,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_65_13",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_65_14",
        "type": "straight",
        "startX": 328,
        "startY": 208,
        "endX": 328,
        "endY": 232,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 66,
    "name": "Labyrinth 66",
    "walls": [
      {
        "id": "w_t1_66",
        "x1": 81,
        "y1": 68,
        "x2": 179,
        "y2": 68
      },
      {
        "id": "w_t2_66",
        "x1": 215,
        "y1": 68,
        "x2": 323,
        "y2": 68
      },
      {
        "id": "w_b1_66",
        "x1": 81,
        "y1": 332,
        "x2": 177,
        "y2": 332
      },
      {
        "id": "w_b2_66",
        "x1": 213,
        "y1": 332,
        "x2": 323,
        "y2": 332
      },
      {
        "id": "w_l1_66",
        "x1": 81,
        "y1": 68,
        "x2": 81,
        "y2": 172
      },
      {
        "id": "w_l2_66",
        "x1": 81,
        "y1": 208,
        "x2": 81,
        "y2": 332
      },
      {
        "id": "w_r1_66",
        "x1": 323,
        "y1": 68,
        "x2": 323,
        "y2": 184
      },
      {
        "id": "bg_r_66",
        "x1": 323,
        "y1": 184,
        "x2": 323,
        "y2": 220,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_66",
        "x1": 323,
        "y1": 220,
        "x2": 323,
        "y2": 332
      },
      {
        "id": "iw1_66",
        "x1": 167,
        "y1": 165,
        "x2": 237,
        "y2": 165
      },
      {
        "id": "iw2_66",
        "x1": 237,
        "y1": 165,
        "x2": 237,
        "y2": 235
      },
      {
        "id": "iw3_66",
        "x1": 167,
        "y1": 235,
        "x2": 237,
        "y2": 235
      }
    ],
    "arrows": [
      {
        "id": "arr_66_1",
        "type": "straight",
        "startX": 278,
        "startY": 202,
        "endX": 305,
        "endY": 202,
        "dir": "right"
      },
      {
        "id": "arr_66_2",
        "type": "straight",
        "startX": 72,
        "startY": 316,
        "endX": 72,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_66_3",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 120
          },
          {
            "x": 200,
            "y": 120
          },
          {
            "x": 200,
            "y": 96
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_66_4",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_66_5",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 280
          },
          {
            "x": 200,
            "y": 280
          },
          {
            "x": 200,
            "y": 304
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_66_6",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_66_7",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_66_8",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_66_9",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 67,
    "name": "Labyrinth 67",
    "walls": [
      {
        "id": "w_t1_67",
        "x1": 67,
        "y1": 81,
        "x2": 173,
        "y2": 81
      },
      {
        "id": "w_t2_67",
        "x1": 209,
        "y1": 81,
        "x2": 330,
        "y2": 81
      },
      {
        "id": "w_b1_67",
        "x1": 67,
        "y1": 319,
        "x2": 177,
        "y2": 319
      },
      {
        "id": "w_b2_67",
        "x1": 213,
        "y1": 319,
        "x2": 330,
        "y2": 319
      },
      {
        "id": "w_l1_67",
        "x1": 67,
        "y1": 81,
        "x2": 67,
        "y2": 173
      },
      {
        "id": "w_l2_67",
        "x1": 67,
        "y1": 209,
        "x2": 67,
        "y2": 319
      },
      {
        "id": "w_r1_67",
        "x1": 330,
        "y1": 81,
        "x2": 330,
        "y2": 170
      },
      {
        "id": "bg_r_67",
        "x1": 330,
        "y1": 170,
        "x2": 330,
        "y2": 206,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_67",
        "x1": 330,
        "y1": 206,
        "x2": 330,
        "y2": 319
      },
      {
        "id": "iw1_67",
        "x1": 112,
        "y1": 200,
        "x2": 173,
        "y2": 200
      },
      {
        "id": "iw2_67",
        "x1": 223,
        "y1": 200,
        "x2": 285,
        "y2": 200
      },
      {
        "id": "iw3_67",
        "x1": 198,
        "y1": 126,
        "x2": 198,
        "y2": 175
      },
      {
        "id": "iw4_67",
        "x1": 198,
        "y1": 225,
        "x2": 198,
        "y2": 274
      }
    ],
    "arrows": [
      {
        "id": "arr_67_1",
        "type": "straight",
        "startX": 285,
        "startY": 188,
        "endX": 312,
        "endY": 188,
        "dir": "right"
      },
      {
        "id": "arr_67_2",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_67_3",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_67_4",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_67_5",
        "type": "straight",
        "startX": 180,
        "startY": 84,
        "endX": 180,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_67_6",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_67_7",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_67_8",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_67_9",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_67_10",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 68,
    "name": "Labyrinth 68",
    "walls": [
      {
        "id": "w_t1_68",
        "x1": 72,
        "y1": 74,
        "x2": 168,
        "y2": 74
      },
      {
        "id": "w_t2_68",
        "x1": 204,
        "y1": 74,
        "x2": 316,
        "y2": 74
      },
      {
        "id": "w_b1_68",
        "x1": 72,
        "y1": 326,
        "x2": 177,
        "y2": 326
      },
      {
        "id": "w_b2_68",
        "x1": 213,
        "y1": 326,
        "x2": 316,
        "y2": 326
      },
      {
        "id": "w_l1_68",
        "x1": 72,
        "y1": 74,
        "x2": 72,
        "y2": 175
      },
      {
        "id": "w_l2_68",
        "x1": 72,
        "y1": 211,
        "x2": 72,
        "y2": 326
      },
      {
        "id": "w_r1_68",
        "x1": 316,
        "y1": 74,
        "x2": 316,
        "y2": 181
      },
      {
        "id": "bg_r_68",
        "x1": 316,
        "y1": 181,
        "x2": 316,
        "y2": 217,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_68",
        "x1": 316,
        "y1": 217,
        "x2": 316,
        "y2": 326
      },
      {
        "id": "iw1_68",
        "x1": 102,
        "y1": 129,
        "x2": 251,
        "y2": 129
      },
      {
        "id": "iw2_68",
        "x1": 137,
        "y1": 271,
        "x2": 286,
        "y2": 271
      }
    ],
    "arrows": [
      {
        "id": "arr_68_1",
        "type": "straight",
        "startX": 271,
        "startY": 199,
        "endX": 298,
        "endY": 199,
        "dir": "right"
      },
      {
        "id": "arr_68_2",
        "type": "straight",
        "startX": 328,
        "startY": 168,
        "endX": 328,
        "endY": 192,
        "dir": "down"
      },
      {
        "id": "arr_68_3",
        "type": "straight",
        "startX": 328,
        "startY": 208,
        "endX": 328,
        "endY": 232,
        "dir": "down"
      },
      {
        "id": "arr_68_4",
        "type": "straight",
        "startX": 328,
        "startY": 96,
        "endX": 328,
        "endY": 120,
        "dir": "down"
      },
      {
        "id": "arr_68_5",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 280
          },
          {
            "x": 200,
            "y": 280
          },
          {
            "x": 200,
            "y": 304
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_68_6",
        "type": "straight",
        "startX": 328,
        "startY": 262,
        "endX": 328,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_68_7",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_68_8",
        "type": "straight",
        "startX": 212,
        "startY": 200,
        "endX": 188,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_68_9",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_68_10",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 84
          },
          {
            "x": 200,
            "y": 84
          },
          {
            "x": 200,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_68_11",
        "type": "straight",
        "startX": 268,
        "startY": 200,
        "endX": 244,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_68_12",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_68_13",
        "type": "straight",
        "startX": 180,
        "startY": 102,
        "endX": 180,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_68_14",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_68_15",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 69,
    "name": "Labyrinth 69",
    "walls": [
      {
        "id": "w_t1_69",
        "x1": 77,
        "y1": 67,
        "x2": 172,
        "y2": 67
      },
      {
        "id": "bg_t_69",
        "x1": 172,
        "y1": 67,
        "x2": 208,
        "y2": 67,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_69",
        "x1": 208,
        "y1": 67,
        "x2": 323,
        "y2": 67
      },
      {
        "id": "w_b1_69",
        "x1": 77,
        "y1": 333,
        "x2": 187,
        "y2": 333
      },
      {
        "id": "w_b2_69",
        "x1": 223,
        "y1": 333,
        "x2": 323,
        "y2": 333
      },
      {
        "id": "w_l1_69",
        "x1": 77,
        "y1": 67,
        "x2": 77,
        "y2": 176
      },
      {
        "id": "w_l2_69",
        "x1": 77,
        "y1": 212,
        "x2": 77,
        "y2": 333
      },
      {
        "id": "w_r1_69",
        "x1": 323,
        "y1": 67,
        "x2": 323,
        "y2": 192
      },
      {
        "id": "w_r2_69",
        "x1": 323,
        "y1": 228,
        "x2": 323,
        "y2": 333
      },
      {
        "id": "iw1_69",
        "x1": 117,
        "y1": 117,
        "x2": 167,
        "y2": 117
      },
      {
        "id": "iw2_69",
        "x1": 233,
        "y1": 283,
        "x2": 283,
        "y2": 283
      }
    ],
    "arrows": [
      {
        "id": "arr_69_1",
        "type": "straight",
        "startX": 190,
        "startY": 112,
        "endX": 190,
        "endY": 85,
        "dir": "up"
      },
      {
        "id": "arr_69_2",
        "type": "straight",
        "startX": 156,
        "startY": 200,
        "endX": 132,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_69_3",
        "type": "straight",
        "startX": 212,
        "startY": 200,
        "endX": 188,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_69_4",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_69_5",
        "type": "straight",
        "startX": 250,
        "startY": 200,
        "endX": 226,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_69_6",
        "type": "straight",
        "startX": 200,
        "startY": 244,
        "endX": 200,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_69_7",
        "type": "straight",
        "startX": 322,
        "startY": 200,
        "endX": 298,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_69_8",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_69_9",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_69_10",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_69_11",
        "type": "straight",
        "startX": 200,
        "startY": 114,
        "endX": 200,
        "endY": 138,
        "dir": "down"
      },
      {
        "id": "arr_69_12",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_69_13",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_69_14",
        "type": "straight",
        "startX": 316,
        "startY": 220,
        "endX": 340,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_69_15",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 70,
    "name": "Labyrinth 70",
    "walls": [
      {
        "id": "w_t1_70",
        "x1": 82,
        "y1": 80,
        "x2": 177,
        "y2": 80
      },
      {
        "id": "bg_t_70",
        "x1": 177,
        "y1": 80,
        "x2": 213,
        "y2": 80,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_70",
        "x1": 213,
        "y1": 80,
        "x2": 330,
        "y2": 80
      },
      {
        "id": "w_b1_70",
        "x1": 82,
        "y1": 320,
        "x2": 198,
        "y2": 320
      },
      {
        "id": "w_b2_70",
        "x1": 234,
        "y1": 320,
        "x2": 330,
        "y2": 320
      },
      {
        "id": "w_l1_70",
        "x1": 82,
        "y1": 80,
        "x2": 82,
        "y2": 178
      },
      {
        "id": "w_l2_70",
        "x1": 82,
        "y1": 214,
        "x2": 82,
        "y2": 320
      },
      {
        "id": "w_r1_70",
        "x1": 330,
        "y1": 80,
        "x2": 330,
        "y2": 178
      },
      {
        "id": "w_r2_70",
        "x1": 330,
        "y1": 214,
        "x2": 330,
        "y2": 320
      },
      {
        "id": "iw1_70",
        "x1": 122,
        "y1": 170,
        "x2": 290,
        "y2": 170
      },
      {
        "id": "iw2_70",
        "x1": 206,
        "y1": 170,
        "x2": 206,
        "y2": 280
      }
    ],
    "arrows": [
      {
        "id": "arr_70_1",
        "type": "straight",
        "startX": 195,
        "startY": 125,
        "endX": 195,
        "endY": 98,
        "dir": "up"
      },
      {
        "id": "arr_70_2",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 96
          },
          {
            "x": 72,
            "y": 96
          },
          {
            "x": 72,
            "y": 120
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_70_3",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 208
          },
          {
            "x": 72,
            "y": 208
          },
          {
            "x": 72,
            "y": 232
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_70_4",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 168
          },
          {
            "x": 72,
            "y": 168
          },
          {
            "x": 72,
            "y": 192
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_70_5",
        "type": "straight",
        "startX": 72,
        "startY": 280,
        "endX": 72,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_70_6",
        "type": "straight",
        "startX": 220,
        "startY": 244,
        "endX": 220,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_70_7",
        "type": "straight",
        "startX": 156,
        "startY": 200,
        "endX": 132,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_70_8",
        "type": "straight",
        "startX": 280,
        "startY": 200,
        "endX": 304,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_70_9",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 298
          },
          {
            "x": 220,
            "y": 298
          },
          {
            "x": 220,
            "y": 322
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_70_10",
        "type": "straight",
        "startX": 226,
        "startY": 200,
        "endX": 250,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_70_11",
        "type": "straight",
        "startX": 220,
        "startY": 188,
        "endX": 220,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_70_12",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_70_13",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_70_14",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_70_15",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 71,
    "name": "Labyrinth 71",
    "walls": [
      {
        "id": "w_t1_71",
        "x1": 68,
        "y1": 73,
        "x2": 162,
        "y2": 73
      },
      {
        "id": "bg_t_71",
        "x1": 162,
        "y1": 73,
        "x2": 198,
        "y2": 73,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_71",
        "x1": 198,
        "y1": 73,
        "x2": 316,
        "y2": 73
      },
      {
        "id": "w_b1_71",
        "x1": 68,
        "y1": 327,
        "x2": 162,
        "y2": 327
      },
      {
        "id": "w_b2_71",
        "x1": 198,
        "y1": 327,
        "x2": 316,
        "y2": 327
      },
      {
        "id": "w_l1_71",
        "x1": 68,
        "y1": 73,
        "x2": 68,
        "y2": 179
      },
      {
        "id": "w_l2_71",
        "x1": 68,
        "y1": 215,
        "x2": 68,
        "y2": 327
      },
      {
        "id": "w_r1_71",
        "x1": 316,
        "y1": 73,
        "x2": 316,
        "y2": 189
      },
      {
        "id": "w_r2_71",
        "x1": 316,
        "y1": 225,
        "x2": 316,
        "y2": 327
      },
      {
        "id": "iw1_71",
        "x1": 157,
        "y1": 165,
        "x2": 227,
        "y2": 165
      },
      {
        "id": "iw2_71",
        "x1": 227,
        "y1": 165,
        "x2": 227,
        "y2": 235
      },
      {
        "id": "iw3_71",
        "x1": 157,
        "y1": 235,
        "x2": 227,
        "y2": 235
      }
    ],
    "arrows": [
      {
        "id": "arr_71_1",
        "type": "straight",
        "startX": 180,
        "startY": 118,
        "endX": 180,
        "endY": 91,
        "dir": "up"
      },
      {
        "id": "arr_71_2",
        "type": "straight",
        "startX": 328,
        "startY": 60,
        "endX": 328,
        "endY": 84,
        "dir": "down"
      },
      {
        "id": "arr_71_3",
        "type": "straight",
        "startX": 244,
        "startY": 200,
        "endX": 268,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_71_4",
        "type": "straight",
        "startX": 298,
        "startY": 220,
        "endX": 322,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_71_5",
        "type": "straight",
        "startX": 328,
        "startY": 298,
        "endX": 328,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_71_6",
        "type": "straight",
        "startX": 328,
        "startY": 168,
        "endX": 328,
        "endY": 192,
        "dir": "down"
      },
      {
        "id": "arr_71_7",
        "type": "straight",
        "startX": 180,
        "startY": 262,
        "endX": 180,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_71_8",
        "type": "straight",
        "startX": 328,
        "startY": 226,
        "endX": 328,
        "endY": 250,
        "dir": "down"
      },
      {
        "id": "arr_71_9",
        "type": "straight",
        "startX": 328,
        "startY": 114,
        "endX": 328,
        "endY": 138,
        "dir": "down"
      },
      {
        "id": "arr_71_10",
        "type": "straight",
        "startX": 212,
        "startY": 200,
        "endX": 188,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_71_11",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_71_12",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_71_13",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 72,
    "name": "Labyrinth 72",
    "walls": [
      {
        "id": "w_t1_72",
        "x1": 73,
        "y1": 66,
        "x2": 192,
        "y2": 66
      },
      {
        "id": "w_t2_72",
        "x1": 228,
        "y1": 66,
        "x2": 323,
        "y2": 66
      },
      {
        "id": "w_b1_72",
        "x1": 73,
        "y1": 335,
        "x2": 172,
        "y2": 335
      },
      {
        "id": "w_b2_72",
        "x1": 208,
        "y1": 335,
        "x2": 323,
        "y2": 335
      },
      {
        "id": "w_l1_72",
        "x1": 73,
        "y1": 66,
        "x2": 73,
        "y2": 180
      },
      {
        "id": "w_l2_72",
        "x1": 73,
        "y1": 216,
        "x2": 73,
        "y2": 335
      },
      {
        "id": "w_r1_72",
        "x1": 323,
        "y1": 66,
        "x2": 323,
        "y2": 175
      },
      {
        "id": "bg_r_72",
        "x1": 323,
        "y1": 175,
        "x2": 323,
        "y2": 211,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_72",
        "x1": 323,
        "y1": 211,
        "x2": 323,
        "y2": 335
      },
      {
        "id": "iw1_72",
        "x1": 153,
        "y1": 101,
        "x2": 153,
        "y2": 300
      },
      {
        "id": "iw2_72",
        "x1": 243,
        "y1": 101,
        "x2": 243,
        "y2": 300
      }
    ],
    "arrows": [
      {
        "id": "arr_72_1",
        "type": "straight",
        "startX": 278,
        "startY": 193,
        "endX": 305,
        "endY": 193,
        "dir": "right"
      },
      {
        "id": "arr_72_2",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_72_3",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_72_4",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_72_5",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_72_6",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_72_7",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 84
          },
          {
            "x": 220,
            "y": 84
          },
          {
            "x": 220,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_72_8",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 73,
    "name": "Labyrinth 73",
    "walls": [
      {
        "id": "w_t1_73",
        "x1": 78,
        "y1": 79,
        "x2": 197,
        "y2": 79
      },
      {
        "id": "w_t2_73",
        "x1": 233,
        "y1": 79,
        "x2": 330,
        "y2": 79
      },
      {
        "id": "w_b1_73",
        "x1": 78,
        "y1": 322,
        "x2": 183,
        "y2": 322
      },
      {
        "id": "w_b2_73",
        "x1": 219,
        "y1": 322,
        "x2": 330,
        "y2": 322
      },
      {
        "id": "w_l1_73",
        "x1": 78,
        "y1": 79,
        "x2": 78,
        "y2": 182
      },
      {
        "id": "w_l2_73",
        "x1": 78,
        "y1": 218,
        "x2": 78,
        "y2": 322
      },
      {
        "id": "w_r1_73",
        "x1": 330,
        "y1": 79,
        "x2": 330,
        "y2": 186
      },
      {
        "id": "bg_r_73",
        "x1": 330,
        "y1": 186,
        "x2": 330,
        "y2": 222,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_73",
        "x1": 330,
        "y1": 222,
        "x2": 330,
        "y2": 322
      },
      {
        "id": "iw1_73",
        "x1": 159,
        "y1": 155,
        "x2": 249,
        "y2": 155
      },
      {
        "id": "iw2_73",
        "x1": 249,
        "y1": 155,
        "x2": 249,
        "y2": 245
      },
      {
        "id": "iw3_73",
        "x1": 159,
        "y1": 245,
        "x2": 249,
        "y2": 245
      }
    ],
    "arrows": [
      {
        "id": "arr_73_1",
        "type": "straight",
        "startX": 285,
        "startY": 204,
        "endX": 312,
        "endY": 204,
        "dir": "right"
      },
      {
        "id": "arr_73_2",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_73_3",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 84
          },
          {
            "x": 220,
            "y": 84
          },
          {
            "x": 220,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_73_4",
        "type": "straight",
        "startX": 212,
        "startY": 200,
        "endX": 188,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_73_5",
        "type": "straight",
        "startX": 220,
        "startY": 138,
        "endX": 220,
        "endY": 114,
        "dir": "up"
      },
      {
        "id": "arr_73_6",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_73_7",
        "type": "straight",
        "startX": 156,
        "startY": 200,
        "endX": 132,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_73_8",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_73_9",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_73_10",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_73_11",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_73_12",
        "type": "straight",
        "startX": 200,
        "startY": 262,
        "endX": 200,
        "endY": 286,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 74,
    "name": "Labyrinth 74",
    "walls": [
      {
        "id": "w_t1_74",
        "x1": 83,
        "y1": 73,
        "x2": 190,
        "y2": 73
      },
      {
        "id": "w_t2_74",
        "x1": 226,
        "y1": 73,
        "x2": 316,
        "y2": 73
      },
      {
        "id": "w_b1_74",
        "x1": 83,
        "y1": 329,
        "x2": 182,
        "y2": 329
      },
      {
        "id": "w_b2_74",
        "x1": 218,
        "y1": 329,
        "x2": 316,
        "y2": 329
      },
      {
        "id": "w_l1_74",
        "x1": 83,
        "y1": 73,
        "x2": 83,
        "y2": 184
      },
      {
        "id": "w_l2_74",
        "x1": 83,
        "y1": 220,
        "x2": 83,
        "y2": 329
      },
      {
        "id": "w_r1_74",
        "x1": 316,
        "y1": 73,
        "x2": 316,
        "y2": 173
      },
      {
        "id": "bg_r_74",
        "x1": 316,
        "y1": 173,
        "x2": 316,
        "y2": 209,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_74",
        "x1": 316,
        "y1": 209,
        "x2": 316,
        "y2": 329
      },
      {
        "id": "iw1_74",
        "x1": 123,
        "y1": 123,
        "x2": 173,
        "y2": 123
      },
      {
        "id": "iw2_74",
        "x1": 226,
        "y1": 279,
        "x2": 276,
        "y2": 279
      }
    ],
    "arrows": [
      {
        "id": "arr_74_1",
        "type": "straight",
        "startX": 271,
        "startY": 191,
        "endX": 298,
        "endY": 191,
        "dir": "right"
      },
      {
        "id": "arr_74_2",
        "type": "straight",
        "startX": 72,
        "startY": 232,
        "endX": 72,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_74_3",
        "type": "straight",
        "startX": 72,
        "startY": 322,
        "endX": 72,
        "endY": 298,
        "dir": "up"
      },
      {
        "id": "arr_74_4",
        "type": "straight",
        "startX": 328,
        "startY": 60,
        "endX": 328,
        "endY": 84,
        "dir": "down"
      },
      {
        "id": "arr_74_5",
        "type": "straight",
        "startX": 72,
        "startY": 192,
        "endX": 72,
        "endY": 168,
        "dir": "up"
      },
      {
        "id": "arr_74_6",
        "type": "straight",
        "startX": 200,
        "startY": 150,
        "endX": 200,
        "endY": 174,
        "dir": "down"
      },
      {
        "id": "arr_74_7",
        "type": "straight",
        "startX": 328,
        "startY": 168,
        "endX": 328,
        "endY": 192,
        "dir": "down"
      },
      {
        "id": "arr_74_8",
        "type": "straight",
        "startX": 328,
        "startY": 244,
        "endX": 328,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_74_9",
        "type": "straight",
        "startX": 328,
        "startY": 114,
        "endX": 328,
        "endY": 138,
        "dir": "down"
      },
      {
        "id": "arr_74_10",
        "type": "straight",
        "startX": 200,
        "startY": 244,
        "endX": 200,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_74_11",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_74_12",
        "type": "straight",
        "startX": 268,
        "startY": 200,
        "endX": 244,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_74_13",
        "type": "straight",
        "startX": 220,
        "startY": 84,
        "endX": 220,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_74_14",
        "type": "straight",
        "startX": 72,
        "startY": 120,
        "endX": 72,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_74_15",
        "type": "straight",
        "startX": 328,
        "startY": 298,
        "endX": 328,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_74_16",
        "type": "straight",
        "startX": 200,
        "startY": 138,
        "endX": 200,
        "endY": 114,
        "dir": "up"
      },
      {
        "id": "arr_74_17",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_74_18",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_74_19",
        "type": "straight",
        "startX": 200,
        "startY": 188,
        "endX": 200,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_74_20",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 75,
    "name": "Labyrinth 75",
    "walls": [
      {
        "id": "w_t1_75",
        "x1": 69,
        "y1": 66,
        "x2": 186,
        "y2": 66
      },
      {
        "id": "bg_t_75",
        "x1": 186,
        "y1": 66,
        "x2": 222,
        "y2": 66,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_75",
        "x1": 222,
        "y1": 66,
        "x2": 323,
        "y2": 66
      },
      {
        "id": "w_b1_75",
        "x1": 69,
        "y1": 316,
        "x2": 183,
        "y2": 316
      },
      {
        "id": "w_b2_75",
        "x1": 219,
        "y1": 316,
        "x2": 323,
        "y2": 316
      },
      {
        "id": "w_l1_75",
        "x1": 69,
        "y1": 66,
        "x2": 69,
        "y2": 175
      },
      {
        "id": "w_l2_75",
        "x1": 69,
        "y1": 211,
        "x2": 69,
        "y2": 316
      },
      {
        "id": "w_r1_75",
        "x1": 323,
        "y1": 66,
        "x2": 323,
        "y2": 174
      },
      {
        "id": "w_r2_75",
        "x1": 323,
        "y1": 210,
        "x2": 323,
        "y2": 316
      },
      {
        "id": "iw1_75",
        "x1": 104,
        "y1": 146,
        "x2": 288,
        "y2": 146
      },
      {
        "id": "iw2_75",
        "x1": 104,
        "y1": 236,
        "x2": 288,
        "y2": 236
      },
      {
        "id": "rot_block_75",
        "x1": 204,
        "y1": 164,
        "x2": 244,
        "y2": 164
      }
    ],
    "arrows": [
      {
        "id": "arr_75_1",
        "type": "straight",
        "startX": 204,
        "startY": 111,
        "endX": 204,
        "endY": 84,
        "dir": "up"
      },
      {
        "id": "arr_75_2",
        "type": "straight",
        "startX": 340,
        "startY": 200,
        "endX": 316,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_75_3",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_75_4",
        "type": "straight",
        "startX": 250,
        "startY": 200,
        "endX": 226,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_75_5",
        "type": "straight",
        "startX": 78,
        "startY": 180,
        "endX": 102,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_75_6",
        "type": "straight",
        "startX": 200,
        "startY": 244,
        "endX": 200,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_75_7",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_75_8",
        "type": "straight",
        "startX": 156,
        "startY": 328,
        "endX": 132,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_75_9",
        "type": "straight",
        "startX": 286,
        "startY": 200,
        "endX": 262,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_75_10",
        "type": "straight",
        "startX": 226,
        "startY": 328,
        "endX": 250,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_75_11",
        "type": "straight",
        "startX": 268,
        "startY": 180,
        "endX": 244,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_75_12",
        "type": "straight",
        "startX": 212,
        "startY": 200,
        "endX": 188,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_75_13",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_75_14",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_75_15",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_75_16",
        "type": "straight",
        "startX": 212,
        "startY": 328,
        "endX": 188,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_75_17",
        "type": "straight",
        "startX": 102,
        "startY": 328,
        "endX": 78,
        "endY": 328,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_75",
        "x": 224,
        "y": 192,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 76,
    "name": "Labyrinth 76",
    "walls": [
      {
        "id": "w_t1_76",
        "x1": 74,
        "y1": 79,
        "x2": 190,
        "y2": 79
      },
      {
        "id": "bg_t_76",
        "x1": 190,
        "y1": 79,
        "x2": 226,
        "y2": 79,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_76",
        "x1": 226,
        "y1": 79,
        "x2": 330,
        "y2": 79
      },
      {
        "id": "w_b1_76",
        "x1": 74,
        "y1": 323,
        "x2": 194,
        "y2": 323
      },
      {
        "id": "w_b2_76",
        "x1": 230,
        "y1": 323,
        "x2": 330,
        "y2": 323
      },
      {
        "id": "w_l1_76",
        "x1": 74,
        "y1": 79,
        "x2": 74,
        "y2": 187
      },
      {
        "id": "w_l2_76",
        "x1": 74,
        "y1": 223,
        "x2": 74,
        "y2": 323
      },
      {
        "id": "w_r1_76",
        "x1": 330,
        "y1": 79,
        "x2": 330,
        "y2": 170
      },
      {
        "id": "w_r2_76",
        "x1": 330,
        "y1": 206,
        "x2": 330,
        "y2": 323
      },
      {
        "id": "iw1_76",
        "x1": 119,
        "y1": 201,
        "x2": 177,
        "y2": 201
      },
      {
        "id": "iw2_76",
        "x1": 227,
        "y1": 201,
        "x2": 285,
        "y2": 201
      },
      {
        "id": "iw3_76",
        "x1": 202,
        "y1": 124,
        "x2": 202,
        "y2": 176
      },
      {
        "id": "iw4_76",
        "x1": 202,
        "y1": 226,
        "x2": 202,
        "y2": 278
      },
      {
        "id": "rot_block_76",
        "x1": 210,
        "y1": 160,
        "x2": 250,
        "y2": 160
      }
    ],
    "arrows": [
      {
        "id": "arr_76_1",
        "type": "straight",
        "startX": 208,
        "startY": 124,
        "endX": 208,
        "endY": 97,
        "dir": "up"
      },
      {
        "id": "arr_76_2",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_76_3",
        "type": "straight",
        "startX": 220,
        "startY": 298,
        "endX": 220,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_76_4",
        "type": "straight",
        "startX": 220,
        "startY": 226,
        "endX": 220,
        "endY": 250,
        "dir": "down"
      },
      {
        "id": "arr_76_5",
        "type": "straight",
        "startX": 188,
        "startY": 180,
        "endX": 212,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_76_6",
        "type": "straight",
        "startX": 304,
        "startY": 180,
        "endX": 280,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_76_7",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_76_8",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_76_9",
        "type": "straight",
        "startX": 220,
        "startY": 188,
        "endX": 220,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_76_10",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_76_11",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_76_12",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_76_13",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_76_14",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_76",
        "x": 230,
        "y": 188,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 77,
    "name": "Labyrinth 77",
    "walls": [
      {
        "id": "w_t1_77",
        "x1": 79,
        "y1": 72,
        "x2": 184,
        "y2": 72
      },
      {
        "id": "bg_t_77",
        "x1": 184,
        "y1": 72,
        "x2": 220,
        "y2": 72,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_77",
        "x1": 220,
        "y1": 72,
        "x2": 316,
        "y2": 72
      },
      {
        "id": "w_b1_77",
        "x1": 79,
        "y1": 330,
        "x2": 167,
        "y2": 330
      },
      {
        "id": "w_b2_77",
        "x1": 203,
        "y1": 330,
        "x2": 316,
        "y2": 330
      },
      {
        "id": "w_l1_77",
        "x1": 79,
        "y1": 72,
        "x2": 79,
        "y2": 188
      },
      {
        "id": "w_l2_77",
        "x1": 79,
        "y1": 224,
        "x2": 79,
        "y2": 330
      },
      {
        "id": "w_r1_77",
        "x1": 316,
        "y1": 72,
        "x2": 316,
        "y2": 181
      },
      {
        "id": "w_r2_77",
        "x1": 316,
        "y1": 217,
        "x2": 316,
        "y2": 330
      },
      {
        "id": "iw1_77",
        "x1": 109,
        "y1": 127,
        "x2": 251,
        "y2": 127
      },
      {
        "id": "iw2_77",
        "x1": 144,
        "y1": 275,
        "x2": 286,
        "y2": 275
      },
      {
        "id": "rot_block_77",
        "x1": 205,
        "y1": 171,
        "x2": 245,
        "y2": 171
      }
    ],
    "arrows": [
      {
        "id": "arr_77_1",
        "type": "straight",
        "startX": 225,
        "startY": 244,
        "endX": 225,
        "endY": 217,
        "dir": "up"
      },
      {
        "id": "arr_77_2",
        "type": "straight",
        "startX": 202,
        "startY": 117,
        "endX": 202,
        "endY": 90,
        "dir": "up"
      },
      {
        "id": "arr_77_3",
        "type": "straight",
        "startX": 328,
        "startY": 174,
        "endX": 328,
        "endY": 150,
        "dir": "up"
      },
      {
        "id": "arr_77_4",
        "type": "straight",
        "startX": 180,
        "startY": 298,
        "endX": 180,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_77_5",
        "type": "straight",
        "startX": 328,
        "startY": 262,
        "endX": 328,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_77_6",
        "type": "straight",
        "startX": 132,
        "startY": 200,
        "endX": 156,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_77_7",
        "type": "straight",
        "startX": 304,
        "startY": 220,
        "endX": 280,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_77_8",
        "type": "straight",
        "startX": 328,
        "startY": 188,
        "endX": 328,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_77_9",
        "type": "straight",
        "startX": 168,
        "startY": 220,
        "endX": 192,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_77_10",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_77_11",
        "type": "straight",
        "startX": 286,
        "startY": 200,
        "endX": 262,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_77_12",
        "type": "straight",
        "startX": 250,
        "startY": 180,
        "endX": 226,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_77_13",
        "type": "straight",
        "startX": 78,
        "startY": 220,
        "endX": 102,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_77_14",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_77_15",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_77_16",
        "type": "straight",
        "startX": 238,
        "startY": 268,
        "endX": 238,
        "endY": 244,
        "dir": "up"
      },
      {
        "id": "arr_77_17",
        "type": "straight",
        "startX": 72,
        "startY": 316,
        "endX": 72,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_77_18",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_77_19",
        "type": "straight",
        "startX": 188,
        "startY": 200,
        "endX": 212,
        "endY": 200,
        "dir": "right"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_77",
        "x": 225,
        "y": 199,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 78,
    "name": "Labyrinth 78",
    "walls": [
      {
        "id": "w_t1_78",
        "x1": 84,
        "y1": 65,
        "x2": 189,
        "y2": 65
      },
      {
        "id": "w_t2_78",
        "x1": 225,
        "y1": 65,
        "x2": 323,
        "y2": 65
      },
      {
        "id": "w_b1_78",
        "x1": 84,
        "y1": 317,
        "x2": 177,
        "y2": 317
      },
      {
        "id": "w_b2_78",
        "x1": 213,
        "y1": 317,
        "x2": 323,
        "y2": 317
      },
      {
        "id": "w_l1_78",
        "x1": 84,
        "y1": 65,
        "x2": 84,
        "y2": 179
      },
      {
        "id": "w_l2_78",
        "x1": 84,
        "y1": 215,
        "x2": 84,
        "y2": 317
      },
      {
        "id": "w_r1_78",
        "x1": 323,
        "y1": 65,
        "x2": 323,
        "y2": 183
      },
      {
        "id": "bg_r_78",
        "x1": 323,
        "y1": 183,
        "x2": 323,
        "y2": 219,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_78",
        "x1": 323,
        "y1": 219,
        "x2": 323,
        "y2": 317
      },
      {
        "id": "iw1_78",
        "x1": 158,
        "y1": 146,
        "x2": 248,
        "y2": 146
      },
      {
        "id": "iw2_78",
        "x1": 248,
        "y1": 146,
        "x2": 248,
        "y2": 236
      },
      {
        "id": "iw3_78",
        "x1": 158,
        "y1": 236,
        "x2": 248,
        "y2": 236
      },
      {
        "id": "rot_block_78",
        "x1": 211,
        "y1": 173,
        "x2": 251,
        "y2": 173
      }
    ],
    "arrows": [
      {
        "id": "arr_78_1",
        "type": "straight",
        "startX": 278,
        "startY": 201,
        "endX": 305,
        "endY": 201,
        "dir": "right"
      },
      {
        "id": "arr_78_2",
        "type": "straight",
        "startX": 72,
        "startY": 268,
        "endX": 72,
        "endY": 244,
        "dir": "up"
      },
      {
        "id": "arr_78_3",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 156
          },
          {
            "x": 72,
            "y": 156
          },
          {
            "x": 72,
            "y": 132
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_78_4",
        "type": "straight",
        "startX": 72,
        "startY": 340,
        "endX": 72,
        "endY": 316,
        "dir": "up"
      },
      {
        "id": "arr_78_5",
        "type": "straight",
        "startX": 150,
        "startY": 328,
        "endX": 174,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_78_6",
        "type": "straight",
        "startX": 150,
        "startY": 200,
        "endX": 174,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_78_7",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_78_8",
        "type": "straight",
        "startX": 262,
        "startY": 328,
        "endX": 286,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_78_9",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 280
          },
          {
            "x": 200,
            "y": 280
          },
          {
            "x": 200,
            "y": 304
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_78_10",
        "type": "straight",
        "startX": 188,
        "startY": 220,
        "endX": 212,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_78_11",
        "type": "straight",
        "startX": 200,
        "startY": 120,
        "endX": 200,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_78_12",
        "type": "straight",
        "startX": 132,
        "startY": 220,
        "endX": 156,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_78_13",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_78_14",
        "type": "straight",
        "startX": 208,
        "startY": 328,
        "endX": 232,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_78_15",
        "type": "straight",
        "startX": 78,
        "startY": 328,
        "endX": 102,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_78_16",
        "type": "straight",
        "startX": 72,
        "startY": 102,
        "endX": 72,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_78_17",
        "type": "straight",
        "startX": 238,
        "startY": 232,
        "endX": 238,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_78_18",
        "type": "straight",
        "startX": 72,
        "startY": 212,
        "endX": 72,
        "endY": 188,
        "dir": "up"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_78",
        "x": 231,
        "y": 201,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 79,
    "name": "Labyrinth 79",
    "walls": [
      {
        "id": "w_t1_79",
        "x1": 70,
        "y1": 78,
        "x2": 184,
        "y2": 78
      },
      {
        "id": "w_t2_79",
        "x1": 220,
        "y1": 78,
        "x2": 330,
        "y2": 78
      },
      {
        "id": "w_b1_79",
        "x1": 70,
        "y1": 324,
        "x2": 179,
        "y2": 324
      },
      {
        "id": "w_b2_79",
        "x1": 215,
        "y1": 324,
        "x2": 330,
        "y2": 324
      },
      {
        "id": "w_l1_79",
        "x1": 70,
        "y1": 78,
        "x2": 70,
        "y2": 191
      },
      {
        "id": "w_l2_79",
        "x1": 70,
        "y1": 227,
        "x2": 70,
        "y2": 324
      },
      {
        "id": "w_r1_79",
        "x1": 330,
        "y1": 78,
        "x2": 330,
        "y2": 178
      },
      {
        "id": "bg_r_79",
        "x1": 330,
        "y1": 178,
        "x2": 330,
        "y2": 214,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_79",
        "x1": 330,
        "y1": 214,
        "x2": 330,
        "y2": 324
      },
      {
        "id": "iw1_79",
        "x1": 110,
        "y1": 171,
        "x2": 290,
        "y2": 171
      },
      {
        "id": "iw2_79",
        "x1": 200,
        "y1": 171,
        "x2": 200,
        "y2": 284
      },
      {
        "id": "rot_block_79",
        "x1": 208,
        "y1": 168,
        "x2": 248,
        "y2": 168
      }
    ],
    "arrows": [
      {
        "id": "arr_79_1",
        "type": "straight",
        "startX": 285,
        "startY": 196,
        "endX": 312,
        "endY": 196,
        "dir": "right"
      },
      {
        "id": "arr_79_2",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_79_3",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_79_4",
        "type": "straight",
        "startX": 200,
        "startY": 120,
        "endX": 200,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_79_5",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 316
          },
          {
            "x": 200,
            "y": 316
          },
          {
            "x": 200,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_79_6",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_79_7",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_79_8",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_79_9",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_79",
        "x": 228,
        "y": 196,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 80,
    "name": "Labyrinth 80",
    "walls": [
      {
        "id": "w_t1_80",
        "x1": 75,
        "y1": 71,
        "x2": 178,
        "y2": 71
      },
      {
        "id": "w_t2_80",
        "x1": 214,
        "y1": 71,
        "x2": 316,
        "y2": 71
      },
      {
        "id": "w_b1_80",
        "x1": 75,
        "y1": 331,
        "x2": 178,
        "y2": 331
      },
      {
        "id": "w_b2_80",
        "x1": 214,
        "y1": 331,
        "x2": 316,
        "y2": 331
      },
      {
        "id": "w_l1_80",
        "x1": 75,
        "y1": 71,
        "x2": 75,
        "y2": 192
      },
      {
        "id": "w_l2_80",
        "x1": 75,
        "y1": 228,
        "x2": 75,
        "y2": 331
      },
      {
        "id": "w_r1_80",
        "x1": 316,
        "y1": 71,
        "x2": 316,
        "y2": 190
      },
      {
        "id": "bg_r_80",
        "x1": 316,
        "y1": 190,
        "x2": 316,
        "y2": 226,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_80",
        "x1": 316,
        "y1": 226,
        "x2": 316,
        "y2": 331
      },
      {
        "id": "iw1_80",
        "x1": 160,
        "y1": 166,
        "x2": 230,
        "y2": 166
      },
      {
        "id": "iw2_80",
        "x1": 230,
        "y1": 166,
        "x2": 230,
        "y2": 236
      },
      {
        "id": "iw3_80",
        "x1": 160,
        "y1": 236,
        "x2": 230,
        "y2": 236
      },
      {
        "id": "rot_block_80",
        "x1": 203,
        "y1": 180,
        "x2": 243,
        "y2": 180
      }
    ],
    "arrows": [
      {
        "id": "arr_80_1",
        "type": "straight",
        "startX": 271,
        "startY": 208,
        "endX": 298,
        "endY": 208,
        "dir": "right"
      },
      {
        "id": "arr_80_2",
        "type": "straight",
        "startX": 188,
        "startY": 200,
        "endX": 212,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_80_3",
        "type": "straight",
        "startX": 200,
        "startY": 102,
        "endX": 200,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_80_4",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_80_5",
        "type": "straight",
        "startX": 328,
        "startY": 304,
        "endX": 328,
        "endY": 280,
        "dir": "up"
      },
      {
        "id": "arr_80_6",
        "type": "straight",
        "startX": 328,
        "startY": 212,
        "endX": 328,
        "endY": 188,
        "dir": "up"
      },
      {
        "id": "arr_80_7",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_80_8",
        "type": "straight",
        "startX": 328,
        "startY": 156,
        "endX": 328,
        "endY": 132,
        "dir": "up"
      },
      {
        "id": "arr_80_9",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_80_10",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_80_11",
        "type": "straight",
        "startX": 200,
        "startY": 262,
        "endX": 200,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_80_12",
        "type": "straight",
        "startX": 328,
        "startY": 250,
        "endX": 328,
        "endY": 226,
        "dir": "up"
      },
      {
        "id": "arr_80_13",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 156
          },
          {
            "x": 200,
            "y": 156
          },
          {
            "x": 200,
            "y": 132
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_80_14",
        "type": "straight",
        "startX": 188,
        "startY": 220,
        "endX": 212,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_80_15",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_80",
        "x": 223,
        "y": 208,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 81,
    "name": "Labyrinth 81",
    "walls": [
      {
        "id": "w_t1_81",
        "x1": 80,
        "y1": 84,
        "x2": 182,
        "y2": 84
      },
      {
        "id": "w_t2_81",
        "x1": 218,
        "y1": 84,
        "x2": 323,
        "y2": 84
      },
      {
        "id": "w_b1_81",
        "x1": 80,
        "y1": 318,
        "x2": 188,
        "y2": 318
      },
      {
        "id": "w_b2_81",
        "x1": 224,
        "y1": 318,
        "x2": 323,
        "y2": 318
      },
      {
        "id": "w_l1_81",
        "x1": 80,
        "y1": 84,
        "x2": 80,
        "y2": 193
      },
      {
        "id": "w_l2_81",
        "x1": 80,
        "y1": 229,
        "x2": 80,
        "y2": 318
      },
      {
        "id": "w_r1_81",
        "x1": 323,
        "y1": 84,
        "x2": 323,
        "y2": 175
      },
      {
        "id": "bg_r_81",
        "x1": 323,
        "y1": 175,
        "x2": 323,
        "y2": 211,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_81",
        "x1": 323,
        "y1": 211,
        "x2": 323,
        "y2": 318
      },
      {
        "id": "iw1_81",
        "x1": 156,
        "y1": 119,
        "x2": 156,
        "y2": 283
      },
      {
        "id": "iw2_81",
        "x1": 246,
        "y1": 119,
        "x2": 246,
        "y2": 283
      },
      {
        "id": "rot_block_81",
        "x1": 209,
        "y1": 165,
        "x2": 249,
        "y2": 165
      }
    ],
    "arrows": [
      {
        "id": "arr_81_1",
        "type": "straight",
        "startX": 278,
        "startY": 193,
        "endX": 305,
        "endY": 193,
        "dir": "right"
      },
      {
        "id": "arr_81_2",
        "type": "straight",
        "startX": 200,
        "startY": 102,
        "endX": 200,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_81_3",
        "type": "straight",
        "startX": 286,
        "startY": 72,
        "endX": 262,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_81_4",
        "type": "straight",
        "startX": 200,
        "startY": 168,
        "endX": 200,
        "endY": 192,
        "dir": "down"
      },
      {
        "id": "arr_81_5",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_81_6",
        "type": "straight",
        "startX": 212,
        "startY": 328,
        "endX": 188,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_81_7",
        "type": "straight",
        "startX": 102,
        "startY": 328,
        "endX": 78,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_81_8",
        "type": "straight",
        "startX": 244,
        "startY": 328,
        "endX": 268,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_81_9",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_81_10",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_81_11",
        "type": "straight",
        "startX": 156,
        "startY": 328,
        "endX": 132,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_81_12",
        "type": "straight",
        "startX": 200,
        "startY": 208,
        "endX": 200,
        "endY": 232,
        "dir": "down"
      },
      {
        "id": "arr_81_13",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 316
          },
          {
            "x": 220,
            "y": 316
          },
          {
            "x": 220,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_81_14",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_81_15",
        "type": "straight",
        "startX": 174,
        "startY": 72,
        "endX": 150,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_81_16",
        "type": "straight",
        "startX": 200,
        "startY": 262,
        "endX": 200,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_81_17",
        "type": "straight",
        "startX": 200,
        "startY": 156,
        "endX": 200,
        "endY": 132,
        "dir": "up"
      },
      {
        "id": "arr_81_18",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_81",
        "x": 229,
        "y": 193,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 82,
    "name": "Labyrinth 82",
    "walls": [
      {
        "id": "w_t1_82",
        "x1": 65,
        "y1": 77,
        "x2": 177,
        "y2": 77
      },
      {
        "id": "bg_t_82",
        "x1": 177,
        "y1": 77,
        "x2": 213,
        "y2": 77,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_82",
        "x1": 213,
        "y1": 77,
        "x2": 330,
        "y2": 77
      },
      {
        "id": "w_b1_82",
        "x1": 65,
        "y1": 326,
        "x2": 189,
        "y2": 326
      },
      {
        "id": "w_b2_82",
        "x1": 225,
        "y1": 326,
        "x2": 330,
        "y2": 326
      },
      {
        "id": "w_l1_82",
        "x1": 65,
        "y1": 77,
        "x2": 65,
        "y2": 195
      },
      {
        "id": "w_l2_82",
        "x1": 65,
        "y1": 231,
        "x2": 65,
        "y2": 326
      },
      {
        "id": "w_r1_82",
        "x1": 330,
        "y1": 77,
        "x2": 330,
        "y2": 187
      },
      {
        "id": "w_r2_82",
        "x1": 330,
        "y1": 223,
        "x2": 330,
        "y2": 326
      },
      {
        "id": "iw1_82",
        "x1": 95,
        "y1": 132,
        "x2": 265,
        "y2": 132
      },
      {
        "id": "iw2_82",
        "x1": 130,
        "y1": 271,
        "x2": 300,
        "y2": 271
      },
      {
        "id": "rot_block_82",
        "x1": 205,
        "y1": 177,
        "x2": 245,
        "y2": 177
      }
    ],
    "arrows": [
      {
        "id": "arr_82_1",
        "type": "straight",
        "startX": 225,
        "startY": 250,
        "endX": 225,
        "endY": 223,
        "dir": "up"
      },
      {
        "id": "arr_82_2",
        "type": "straight",
        "startX": 195,
        "startY": 122,
        "endX": 195,
        "endY": 95,
        "dir": "up"
      },
      {
        "id": "arr_82_3",
        "type": "straight",
        "startX": 156,
        "startY": 220,
        "endX": 132,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_82_4",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_82_5",
        "type": "straight",
        "startX": 262,
        "startY": 200,
        "endX": 286,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_82_6",
        "type": "straight",
        "startX": 200,
        "startY": 280,
        "endX": 200,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_82_7",
        "type": "straight",
        "startX": 168,
        "startY": 200,
        "endX": 192,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_82_8",
        "type": "straight",
        "startX": 322,
        "startY": 220,
        "endX": 298,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_82_9",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_82_10",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_82_11",
        "type": "straight",
        "startX": 208,
        "startY": 200,
        "endX": 232,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_82_12",
        "type": "straight",
        "startX": 220,
        "startY": 316,
        "endX": 220,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_82_13",
        "type": "straight",
        "startX": 268,
        "startY": 220,
        "endX": 244,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_82_14",
        "type": "straight",
        "startX": 78,
        "startY": 200,
        "endX": 102,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_82_15",
        "type": "straight",
        "startX": 212,
        "startY": 220,
        "endX": 188,
        "endY": 220,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_82",
        "x": 225,
        "y": 205,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 83,
    "name": "Labyrinth 83",
    "walls": [
      {
        "id": "w_t1_83",
        "x1": 71,
        "y1": 70,
        "x2": 173,
        "y2": 70
      },
      {
        "id": "bg_t_83",
        "x1": 173,
        "y1": 70,
        "x2": 209,
        "y2": 70,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_83",
        "x1": 209,
        "y1": 70,
        "x2": 317,
        "y2": 70
      },
      {
        "id": "w_b1_83",
        "x1": 71,
        "y1": 333,
        "x2": 164,
        "y2": 333
      },
      {
        "id": "w_b2_83",
        "x1": 200,
        "y1": 333,
        "x2": 317,
        "y2": 333
      },
      {
        "id": "w_l1_83",
        "x1": 71,
        "y1": 70,
        "x2": 71,
        "y2": 170
      },
      {
        "id": "w_l2_83",
        "x1": 71,
        "y1": 206,
        "x2": 71,
        "y2": 333
      },
      {
        "id": "w_r1_83",
        "x1": 317,
        "y1": 70,
        "x2": 317,
        "y2": 172
      },
      {
        "id": "w_r2_83",
        "x1": 317,
        "y1": 208,
        "x2": 317,
        "y2": 333
      },
      {
        "id": "iw1_83",
        "x1": 111,
        "y1": 120,
        "x2": 161,
        "y2": 120
      },
      {
        "id": "iw2_83",
        "x1": 227,
        "y1": 283,
        "x2": 277,
        "y2": 283
      },
      {
        "id": "rot_block_83",
        "x1": 202,
        "y1": 162,
        "x2": 242,
        "y2": 162
      }
    ],
    "arrows": [
      {
        "id": "arr_83_1",
        "type": "straight",
        "startX": 222,
        "startY": 235,
        "endX": 222,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_83_2",
        "type": "straight",
        "startX": 191,
        "startY": 115,
        "endX": 191,
        "endY": 88,
        "dir": "up"
      },
      {
        "id": "arr_83_3",
        "type": "straight",
        "startX": 180,
        "startY": 150,
        "endX": 180,
        "endY": 174,
        "dir": "down"
      },
      {
        "id": "arr_83_4",
        "type": "straight",
        "startX": 232,
        "startY": 180,
        "endX": 208,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_83_5",
        "type": "straight",
        "startX": 328,
        "startY": 268,
        "endX": 328,
        "endY": 244,
        "dir": "up"
      },
      {
        "id": "arr_83_6",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_83_7",
        "type": "straight",
        "startX": 102,
        "startY": 180,
        "endX": 78,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_83_8",
        "type": "straight",
        "startX": 238,
        "startY": 232,
        "endX": 238,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_83_9",
        "type": "straight",
        "startX": 328,
        "startY": 174,
        "endX": 328,
        "endY": 150,
        "dir": "up"
      },
      {
        "id": "arr_83_10",
        "type": "straight",
        "startX": 200,
        "startY": 232,
        "endX": 200,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_83_11",
        "type": "straight",
        "startX": 328,
        "startY": 102,
        "endX": 328,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_83_12",
        "type": "straight",
        "startX": 328,
        "startY": 280,
        "endX": 328,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_83_13",
        "type": "straight",
        "startX": 180,
        "startY": 208,
        "endX": 180,
        "endY": 232,
        "dir": "down"
      },
      {
        "id": "arr_83_14",
        "type": "straight",
        "startX": 322,
        "startY": 200,
        "endX": 298,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_83_15",
        "type": "straight",
        "startX": 180,
        "startY": 298,
        "endX": 180,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_83_16",
        "type": "straight",
        "startX": 220,
        "startY": 286,
        "endX": 220,
        "endY": 262,
        "dir": "up"
      },
      {
        "id": "arr_83_17",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_83_18",
        "type": "straight",
        "startX": 200,
        "startY": 304,
        "endX": 200,
        "endY": 280,
        "dir": "up"
      },
      {
        "id": "arr_83_19",
        "type": "straight",
        "startX": 304,
        "startY": 180,
        "endX": 280,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_83_20",
        "type": "straight",
        "startX": 180,
        "startY": 78,
        "endX": 180,
        "endY": 102,
        "dir": "down"
      },
      {
        "id": "arr_83_21",
        "type": "straight",
        "startX": 156,
        "startY": 180,
        "endX": 132,
        "endY": 180,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_83",
        "x": 222,
        "y": 190,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 84,
    "name": "Labyrinth 84",
    "walls": [
      {
        "id": "w_t1_84",
        "x1": 76,
        "y1": 83,
        "x2": 176,
        "y2": 83
      },
      {
        "id": "bg_t_84",
        "x1": 176,
        "y1": 83,
        "x2": 212,
        "y2": 83,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_84",
        "x1": 212,
        "y1": 83,
        "x2": 323,
        "y2": 83
      },
      {
        "id": "w_b1_84",
        "x1": 76,
        "y1": 320,
        "x2": 173,
        "y2": 320
      },
      {
        "id": "w_b2_84",
        "x1": 209,
        "y1": 320,
        "x2": 323,
        "y2": 320
      },
      {
        "id": "w_l1_84",
        "x1": 76,
        "y1": 83,
        "x2": 76,
        "y2": 171
      },
      {
        "id": "w_l2_84",
        "x1": 76,
        "y1": 207,
        "x2": 76,
        "y2": 320
      },
      {
        "id": "w_r1_84",
        "x1": 323,
        "y1": 83,
        "x2": 323,
        "y2": 183
      },
      {
        "id": "w_r2_84",
        "x1": 323,
        "y1": 219,
        "x2": 323,
        "y2": 320
      },
      {
        "id": "iw1_84",
        "x1": 111,
        "y1": 156,
        "x2": 288,
        "y2": 156
      },
      {
        "id": "iw2_84",
        "x1": 111,
        "y1": 246,
        "x2": 288,
        "y2": 246
      },
      {
        "id": "rot_block_84",
        "x1": 207,
        "y1": 173,
        "x2": 247,
        "y2": 173
      }
    ],
    "arrows": [
      {
        "id": "arr_84_1",
        "type": "straight",
        "startX": 194,
        "startY": 128,
        "endX": 194,
        "endY": 101,
        "dir": "up"
      },
      {
        "id": "arr_84_2",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_84_3",
        "type": "straight",
        "startX": 244,
        "startY": 72,
        "endX": 268,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_84_4",
        "type": "straight",
        "startX": 280,
        "startY": 200,
        "endX": 304,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_84_5",
        "type": "straight",
        "startX": 220,
        "startY": 232,
        "endX": 220,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_84_6",
        "type": "straight",
        "startX": 168,
        "startY": 200,
        "endX": 192,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_84_7",
        "type": "straight",
        "startX": 226,
        "startY": 200,
        "endX": 250,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_84_8",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_84_9",
        "type": "straight",
        "startX": 72,
        "startY": 316,
        "endX": 72,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_84_10",
        "type": "straight",
        "startX": 168,
        "startY": 72,
        "endX": 192,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_84_11",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_84_12",
        "type": "straight",
        "startX": 60,
        "startY": 72,
        "endX": 84,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_84_13",
        "type": "straight",
        "startX": 168,
        "startY": 220,
        "endX": 192,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_84_14",
        "type": "straight",
        "startX": 304,
        "startY": 220,
        "endX": 280,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_84_15",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_84_16",
        "type": "straight",
        "startX": 114,
        "startY": 200,
        "endX": 138,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_84_17",
        "type": "straight",
        "startX": 96,
        "startY": 220,
        "endX": 120,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_84_18",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_84_19",
        "type": "straight",
        "startX": 114,
        "startY": 72,
        "endX": 138,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_84_20",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_84",
        "x": 227,
        "y": 201,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 85,
    "name": "Labyrinth 85",
    "walls": [
      {
        "id": "w_t1_85",
        "x1": 81,
        "y1": 76,
        "x2": 181,
        "y2": 76
      },
      {
        "id": "w_t2_85",
        "x1": 217,
        "y1": 76,
        "x2": 330,
        "y2": 76
      },
      {
        "id": "w_b1_85",
        "x1": 81,
        "y1": 327,
        "x2": 183,
        "y2": 327
      },
      {
        "id": "w_b2_85",
        "x1": 219,
        "y1": 327,
        "x2": 330,
        "y2": 327
      },
      {
        "id": "w_l1_85",
        "x1": 81,
        "y1": 76,
        "x2": 81,
        "y2": 173
      },
      {
        "id": "w_l2_85",
        "x1": 81,
        "y1": 209,
        "x2": 81,
        "y2": 327
      },
      {
        "id": "w_r1_85",
        "x1": 330,
        "y1": 76,
        "x2": 330,
        "y2": 195
      },
      {
        "id": "bg_r_85",
        "x1": 330,
        "y1": 195,
        "x2": 330,
        "y2": 231,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_85",
        "x1": 330,
        "y1": 231,
        "x2": 330,
        "y2": 327
      },
      {
        "id": "iw1_85",
        "x1": 126,
        "y1": 201,
        "x2": 180,
        "y2": 201
      },
      {
        "id": "iw2_85",
        "x1": 230,
        "y1": 201,
        "x2": 285,
        "y2": 201
      },
      {
        "id": "iw3_85",
        "x1": 205,
        "y1": 121,
        "x2": 205,
        "y2": 176
      },
      {
        "id": "iw4_85",
        "x1": 205,
        "y1": 226,
        "x2": 205,
        "y2": 282
      },
      {
        "id": "rot_block_85",
        "x1": 213,
        "y1": 185,
        "x2": 253,
        "y2": 185
      }
    ],
    "arrows": [
      {
        "id": "arr_85_1",
        "type": "straight",
        "startX": 285,
        "startY": 213,
        "endX": 312,
        "endY": 213,
        "dir": "right"
      },
      {
        "id": "arr_85_2",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_85_3",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_85_4",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_85_5",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_85_6",
        "type": "straight",
        "startX": 200,
        "startY": 138,
        "endX": 200,
        "endY": 114,
        "dir": "up"
      },
      {
        "id": "arr_85_7",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_85_8",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_85_9",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_85",
        "x": 233,
        "y": 213,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 86,
    "name": "Labyrinth 86",
    "walls": [
      {
        "id": "w_t1_86",
        "x1": 66,
        "y1": 69,
        "x2": 165,
        "y2": 69
      },
      {
        "id": "w_t2_86",
        "x1": 201,
        "y1": 69,
        "x2": 317,
        "y2": 69
      },
      {
        "id": "w_b1_86",
        "x1": 66,
        "y1": 334,
        "x2": 174,
        "y2": 334
      },
      {
        "id": "w_b2_86",
        "x1": 210,
        "y1": 334,
        "x2": 317,
        "y2": 334
      },
      {
        "id": "w_l1_86",
        "x1": 66,
        "y1": 69,
        "x2": 66,
        "y2": 174
      },
      {
        "id": "w_l2_86",
        "x1": 66,
        "y1": 210,
        "x2": 66,
        "y2": 334
      },
      {
        "id": "w_r1_86",
        "x1": 317,
        "y1": 69,
        "x2": 317,
        "y2": 180
      },
      {
        "id": "bg_r_86",
        "x1": 317,
        "y1": 180,
        "x2": 317,
        "y2": 216,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_86",
        "x1": 317,
        "y1": 216,
        "x2": 317,
        "y2": 334
      },
      {
        "id": "iw1_86",
        "x1": 146,
        "y1": 104,
        "x2": 146,
        "y2": 299
      },
      {
        "id": "iw2_86",
        "x1": 236,
        "y1": 104,
        "x2": 236,
        "y2": 299
      },
      {
        "id": "rot_block_86",
        "x1": 199,
        "y1": 170,
        "x2": 239,
        "y2": 170
      }
    ],
    "arrows": [
      {
        "id": "arr_86_1",
        "type": "straight",
        "startX": 272,
        "startY": 198,
        "endX": 299,
        "endY": 198,
        "dir": "right"
      },
      {
        "id": "arr_86_2",
        "type": "straight",
        "startX": 328,
        "startY": 156,
        "endX": 328,
        "endY": 132,
        "dir": "up"
      },
      {
        "id": "arr_86_3",
        "type": "straight",
        "startX": 180,
        "startY": 268,
        "endX": 180,
        "endY": 244,
        "dir": "up"
      },
      {
        "id": "arr_86_4",
        "type": "straight",
        "startX": 180,
        "startY": 340,
        "endX": 180,
        "endY": 316,
        "dir": "up"
      },
      {
        "id": "arr_86_5",
        "type": "straight",
        "startX": 328,
        "startY": 102,
        "endX": 328,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_86_6",
        "type": "straight",
        "startX": 180,
        "startY": 192,
        "endX": 180,
        "endY": 168,
        "dir": "up"
      },
      {
        "id": "arr_86_7",
        "type": "straight",
        "startX": 328,
        "startY": 226,
        "endX": 328,
        "endY": 250,
        "dir": "down"
      },
      {
        "id": "arr_86_8",
        "type": "straight",
        "startX": 328,
        "startY": 280,
        "endX": 328,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_86_9",
        "type": "straight",
        "startX": 180,
        "startY": 84,
        "endX": 180,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_86_10",
        "type": "straight",
        "startX": 328,
        "startY": 212,
        "endX": 328,
        "endY": 188,
        "dir": "up"
      },
      {
        "id": "arr_86_11",
        "type": "straight",
        "startX": 200,
        "startY": 280,
        "endX": 200,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_86_12",
        "type": "straight",
        "startX": 200,
        "startY": 208,
        "endX": 200,
        "endY": 232,
        "dir": "down"
      },
      {
        "id": "arr_86_13",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_86_14",
        "type": "straight",
        "startX": 180,
        "startY": 138,
        "endX": 180,
        "endY": 114,
        "dir": "up"
      },
      {
        "id": "arr_86_15",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_86",
        "x": 219,
        "y": 198,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 87,
    "name": "Labyrinth 87",
    "walls": [
      {
        "id": "w_t1_87",
        "x1": 72,
        "y1": 82,
        "x2": 170,
        "y2": 82
      },
      {
        "id": "w_t2_87",
        "x1": 206,
        "y1": 82,
        "x2": 323,
        "y2": 82
      },
      {
        "id": "w_b1_87",
        "x1": 72,
        "y1": 321,
        "x2": 184,
        "y2": 321
      },
      {
        "id": "w_b2_87",
        "x1": 220,
        "y1": 321,
        "x2": 323,
        "y2": 321
      },
      {
        "id": "w_l1_87",
        "x1": 72,
        "y1": 82,
        "x2": 72,
        "y2": 175
      },
      {
        "id": "w_l2_87",
        "x1": 72,
        "y1": 211,
        "x2": 72,
        "y2": 321
      },
      {
        "id": "w_r1_87",
        "x1": 323,
        "y1": 82,
        "x2": 323,
        "y2": 192
      },
      {
        "id": "bg_r_87",
        "x1": 323,
        "y1": 192,
        "x2": 323,
        "y2": 228,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_87",
        "x1": 323,
        "y1": 228,
        "x2": 323,
        "y2": 321
      },
      {
        "id": "iw1_87",
        "x1": 152,
        "y1": 156,
        "x2": 242,
        "y2": 156
      },
      {
        "id": "iw2_87",
        "x1": 242,
        "y1": 156,
        "x2": 242,
        "y2": 246
      },
      {
        "id": "iw3_87",
        "x1": 152,
        "y1": 246,
        "x2": 242,
        "y2": 246
      },
      {
        "id": "rot_block_87",
        "x1": 205,
        "y1": 182,
        "x2": 245,
        "y2": 182
      }
    ],
    "arrows": [
      {
        "id": "arr_87_1",
        "type": "straight",
        "startX": 278,
        "startY": 210,
        "endX": 305,
        "endY": 210,
        "dir": "right"
      },
      {
        "id": "arr_87_2",
        "type": "straight",
        "startX": 192,
        "startY": 200,
        "endX": 168,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_87_3",
        "type": "straight",
        "startX": 60,
        "startY": 72,
        "endX": 84,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_87_4",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_87_5",
        "type": "straight",
        "startX": 188,
        "startY": 72,
        "endX": 212,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_87_6",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_87_7",
        "type": "straight",
        "startX": 180,
        "startY": 84,
        "endX": 180,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_87_8",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_87_9",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_87_10",
        "type": "straight",
        "startX": 232,
        "startY": 200,
        "endX": 208,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_87_11",
        "type": "straight",
        "startX": 244,
        "startY": 72,
        "endX": 268,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_87_12",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_87_13",
        "type": "straight",
        "startX": 114,
        "startY": 72,
        "endX": 138,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_87_14",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_87_15",
        "type": "straight",
        "startX": 180,
        "startY": 138,
        "endX": 180,
        "endY": 114,
        "dir": "up"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_87",
        "x": 225,
        "y": 210,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 88,
    "name": "Labyrinth 88",
    "walls": [
      {
        "id": "w_t1_88",
        "x1": 77,
        "y1": 76,
        "x2": 174,
        "y2": 76
      },
      {
        "id": "bg_t_88",
        "x1": 174,
        "y1": 76,
        "x2": 210,
        "y2": 76,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_88",
        "x1": 210,
        "y1": 76,
        "x2": 330,
        "y2": 76
      },
      {
        "id": "w_b1_88",
        "x1": 77,
        "y1": 328,
        "x2": 194,
        "y2": 328
      },
      {
        "id": "w_b2_88",
        "x1": 230,
        "y1": 328,
        "x2": 330,
        "y2": 328
      },
      {
        "id": "w_l1_88",
        "x1": 77,
        "y1": 76,
        "x2": 77,
        "y2": 178
      },
      {
        "id": "w_l2_88",
        "x1": 77,
        "y1": 214,
        "x2": 77,
        "y2": 328
      },
      {
        "id": "w_r1_88",
        "x1": 330,
        "y1": 76,
        "x2": 330,
        "y2": 178
      },
      {
        "id": "w_r2_88",
        "x1": 330,
        "y1": 214,
        "x2": 330,
        "y2": 328
      },
      {
        "id": "iw1_88",
        "x1": 117,
        "y1": 172,
        "x2": 290,
        "y2": 172
      },
      {
        "id": "iw2_88",
        "x1": 203,
        "y1": 172,
        "x2": 203,
        "y2": 288
      },
      {
        "id": "rot_block_88",
        "x1": 211,
        "y1": 168,
        "x2": 251,
        "y2": 168
      }
    ],
    "arrows": [
      {
        "id": "arr_88_1",
        "type": "straight",
        "startX": 231,
        "startY": 241,
        "endX": 231,
        "endY": 214,
        "dir": "up"
      },
      {
        "id": "arr_88_2",
        "type": "straight",
        "startX": 192,
        "startY": 121,
        "endX": 192,
        "endY": 94,
        "dir": "up"
      },
      {
        "id": "arr_88_3",
        "type": "straight",
        "startX": 340,
        "startY": 200,
        "endX": 316,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_88_4",
        "type": "straight",
        "startX": 220,
        "startY": 304,
        "endX": 220,
        "endY": 280,
        "dir": "up"
      },
      {
        "id": "arr_88_5",
        "type": "straight",
        "startX": 220,
        "startY": 316,
        "endX": 220,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_88_6",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_88_7",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_88_8",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_88_9",
        "type": "straight",
        "startX": 238,
        "startY": 304,
        "endX": 238,
        "endY": 280,
        "dir": "up"
      },
      {
        "id": "arr_88_10",
        "type": "straight",
        "startX": 72,
        "startY": 316,
        "endX": 72,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_88_11",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_88_12",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_88_13",
        "type": "straight",
        "startX": 220,
        "startY": 250,
        "endX": 220,
        "endY": 226,
        "dir": "up"
      },
      {
        "id": "arr_88_14",
        "type": "straight",
        "startX": 268,
        "startY": 180,
        "endX": 244,
        "endY": 180,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_88",
        "x": 231,
        "y": 196,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 89,
    "name": "Labyrinth 89",
    "walls": [
      {
        "id": "w_t1_89",
        "x1": 82,
        "y1": 69,
        "x2": 169,
        "y2": 69
      },
      {
        "id": "bg_t_89",
        "x1": 169,
        "y1": 69,
        "x2": 205,
        "y2": 69,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_89",
        "x1": 205,
        "y1": 69,
        "x2": 317,
        "y2": 69
      },
      {
        "id": "w_b1_89",
        "x1": 82,
        "y1": 335,
        "x2": 169,
        "y2": 335
      },
      {
        "id": "w_b2_89",
        "x1": 205,
        "y1": 335,
        "x2": 317,
        "y2": 335
      },
      {
        "id": "w_l1_89",
        "x1": 82,
        "y1": 69,
        "x2": 82,
        "y2": 179
      },
      {
        "id": "w_l2_89",
        "x1": 82,
        "y1": 215,
        "x2": 82,
        "y2": 335
      },
      {
        "id": "w_r1_89",
        "x1": 317,
        "y1": 69,
        "x2": 317,
        "y2": 190
      },
      {
        "id": "w_r2_89",
        "x1": 317,
        "y1": 226,
        "x2": 317,
        "y2": 335
      },
      {
        "id": "iw1_89",
        "x1": 164,
        "y1": 167,
        "x2": 234,
        "y2": 167
      },
      {
        "id": "iw2_89",
        "x1": 234,
        "y1": 167,
        "x2": 234,
        "y2": 237
      },
      {
        "id": "iw3_89",
        "x1": 164,
        "y1": 237,
        "x2": 234,
        "y2": 237
      },
      {
        "id": "rot_block_89",
        "x1": 207,
        "y1": 180,
        "x2": 247,
        "y2": 180
      }
    ],
    "arrows": [
      {
        "id": "arr_89_1",
        "type": "straight",
        "startX": 187,
        "startY": 114,
        "endX": 187,
        "endY": 87,
        "dir": "up"
      },
      {
        "id": "arr_89_2",
        "type": "straight",
        "startX": 72,
        "startY": 156,
        "endX": 72,
        "endY": 132,
        "dir": "up"
      },
      {
        "id": "arr_89_3",
        "type": "straight",
        "startX": 212,
        "startY": 200,
        "endX": 188,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_89_4",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_89_5",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 250
          },
          {
            "x": 72,
            "y": 250
          },
          {
            "x": 72,
            "y": 226
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_89_6",
        "type": "straight",
        "startX": 328,
        "startY": 286,
        "endX": 328,
        "endY": 262,
        "dir": "up"
      },
      {
        "id": "arr_89_7",
        "type": "straight",
        "startX": 280,
        "startY": 200,
        "endX": 304,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_89_8",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_89_9",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_89_10",
        "type": "straight",
        "startX": 72,
        "startY": 280,
        "endX": 72,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_89_11",
        "type": "straight",
        "startX": 72,
        "startY": 212,
        "endX": 72,
        "endY": 188,
        "dir": "up"
      },
      {
        "id": "arr_89_12",
        "type": "straight",
        "startX": 328,
        "startY": 232,
        "endX": 328,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_89_13",
        "type": "straight",
        "startX": 180,
        "startY": 262,
        "endX": 180,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_89_14",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_89_15",
        "type": "straight",
        "startX": 328,
        "startY": 138,
        "endX": 328,
        "endY": 114,
        "dir": "up"
      },
      {
        "id": "arr_89_16",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_89_17",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_89_18",
        "type": "straight",
        "startX": 328,
        "startY": 192,
        "endX": 328,
        "endY": 168,
        "dir": "up"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_89",
        "x": 227,
        "y": 208,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 90,
    "name": "Labyrinth 90",
    "walls": [
      {
        "id": "w_t1_90",
        "x1": 67,
        "y1": 82,
        "x2": 164,
        "y2": 82
      },
      {
        "id": "bg_t_90",
        "x1": 164,
        "y1": 82,
        "x2": 200,
        "y2": 82,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_90",
        "x1": 200,
        "y1": 82,
        "x2": 323,
        "y2": 82
      },
      {
        "id": "w_b1_90",
        "x1": 67,
        "y1": 322,
        "x2": 169,
        "y2": 322
      },
      {
        "id": "w_b2_90",
        "x1": 205,
        "y1": 322,
        "x2": 323,
        "y2": 322
      },
      {
        "id": "w_l1_90",
        "x1": 67,
        "y1": 82,
        "x2": 67,
        "y2": 180
      },
      {
        "id": "w_l2_90",
        "x1": 67,
        "y1": 216,
        "x2": 67,
        "y2": 322
      },
      {
        "id": "w_r1_90",
        "x1": 323,
        "y1": 82,
        "x2": 323,
        "y2": 175
      },
      {
        "id": "w_r2_90",
        "x1": 323,
        "y1": 211,
        "x2": 323,
        "y2": 322
      },
      {
        "id": "iw1_90",
        "x1": 112,
        "y1": 202,
        "x2": 170,
        "y2": 202
      },
      {
        "id": "iw2_90",
        "x1": 220,
        "y1": 202,
        "x2": 278,
        "y2": 202
      },
      {
        "id": "iw3_90",
        "x1": 195,
        "y1": 127,
        "x2": 195,
        "y2": 177
      },
      {
        "id": "iw4_90",
        "x1": 195,
        "y1": 227,
        "x2": 195,
        "y2": 277
      },
      {
        "id": "rot_block_90",
        "x1": 203,
        "y1": 165,
        "x2": 243,
        "y2": 165
      }
    ],
    "arrows": [
      {
        "id": "arr_90_1",
        "type": "straight",
        "startX": 182,
        "startY": 127,
        "endX": 182,
        "endY": 100,
        "dir": "up"
      },
      {
        "id": "arr_90_2",
        "type": "straight",
        "startX": 102,
        "startY": 72,
        "endX": 78,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_90_3",
        "type": "straight",
        "startX": 150,
        "startY": 72,
        "endX": 174,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_90_4",
        "type": "straight",
        "startX": 180,
        "startY": 208,
        "endX": 180,
        "endY": 232,
        "dir": "down"
      },
      {
        "id": "arr_90_5",
        "type": "straight",
        "startX": 244,
        "startY": 72,
        "endX": 268,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_90_6",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_90_7",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_90_8",
        "type": "straight",
        "startX": 180,
        "startY": 262,
        "endX": 180,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_90_9",
        "type": "straight",
        "startX": 180,
        "startY": 132,
        "endX": 180,
        "endY": 156,
        "dir": "down"
      },
      {
        "id": "arr_90_10",
        "type": "straight",
        "startX": 188,
        "startY": 72,
        "endX": 212,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_90_11",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_90_12",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_90_13",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_90_14",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_90_15",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_90_16",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_90",
        "x": 223,
        "y": 193,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 91,
    "name": "Labyrinth 91",
    "walls": [
      {
        "id": "w_t1_91",
        "x1": 73,
        "y1": 75,
        "x2": 194,
        "y2": 75
      },
      {
        "id": "w_t2_91",
        "x1": 230,
        "y1": 75,
        "x2": 330,
        "y2": 75
      },
      {
        "id": "w_b1_91",
        "x1": 73,
        "y1": 329,
        "x2": 179,
        "y2": 329
      },
      {
        "id": "w_b2_91",
        "x1": 215,
        "y1": 329,
        "x2": 330,
        "y2": 329
      },
      {
        "id": "w_l1_91",
        "x1": 73,
        "y1": 75,
        "x2": 73,
        "y2": 182
      },
      {
        "id": "w_l2_91",
        "x1": 73,
        "y1": 218,
        "x2": 73,
        "y2": 329
      },
      {
        "id": "w_r1_91",
        "x1": 330,
        "y1": 75,
        "x2": 330,
        "y2": 187
      },
      {
        "id": "bg_r_91",
        "x1": 330,
        "y1": 187,
        "x2": 330,
        "y2": 223,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_91",
        "x1": 330,
        "y1": 223,
        "x2": 330,
        "y2": 329
      },
      {
        "id": "iw1_91",
        "x1": 103,
        "y1": 130,
        "x2": 265,
        "y2": 130
      },
      {
        "id": "iw2_91",
        "x1": 138,
        "y1": 274,
        "x2": 300,
        "y2": 274
      },
      {
        "id": "rot_block_91",
        "x1": 209,
        "y1": 177,
        "x2": 249,
        "y2": 177
      }
    ],
    "arrows": [
      {
        "id": "arr_91_1",
        "type": "straight",
        "startX": 229,
        "startY": 250,
        "endX": 229,
        "endY": 223,
        "dir": "up"
      },
      {
        "id": "arr_91_2",
        "type": "straight",
        "startX": 285,
        "startY": 205,
        "endX": 312,
        "endY": 205,
        "dir": "right"
      },
      {
        "id": "arr_91_3",
        "type": "straight",
        "startX": 232,
        "startY": 200,
        "endX": 208,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_91_4",
        "type": "straight",
        "startX": 150,
        "startY": 220,
        "endX": 174,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_91_5",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 280
          },
          {
            "x": 200,
            "y": 280
          },
          {
            "x": 200,
            "y": 304
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_91_6",
        "type": "straight",
        "startX": 220,
        "startY": 268,
        "endX": 220,
        "endY": 244,
        "dir": "up"
      },
      {
        "id": "arr_91_7",
        "type": "straight",
        "startX": 304,
        "startY": 220,
        "endX": 280,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_91_8",
        "type": "straight",
        "startX": 286,
        "startY": 200,
        "endX": 262,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_91_9",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_91_10",
        "type": "straight",
        "startX": 238,
        "startY": 268,
        "endX": 238,
        "endY": 244,
        "dir": "up"
      },
      {
        "id": "arr_91_11",
        "type": "straight",
        "startX": 156,
        "startY": 200,
        "endX": 132,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_91_12",
        "type": "straight",
        "startX": 78,
        "startY": 220,
        "endX": 102,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_91_13",
        "type": "straight",
        "startX": 220,
        "startY": 102,
        "endX": 220,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_91_14",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_91_15",
        "type": "straight",
        "startX": 238,
        "startY": 232,
        "endX": 238,
        "endY": 208,
        "dir": "up"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_91",
        "x": 229,
        "y": 205,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 92,
    "name": "Labyrinth 92",
    "walls": [
      {
        "id": "w_t1_92",
        "x1": 78,
        "y1": 68,
        "x2": 189,
        "y2": 68
      },
      {
        "id": "w_t2_92",
        "x1": 225,
        "y1": 68,
        "x2": 317,
        "y2": 68
      },
      {
        "id": "w_b1_92",
        "x1": 78,
        "y1": 316,
        "x2": 180,
        "y2": 316
      },
      {
        "id": "w_b2_92",
        "x1": 216,
        "y1": 316,
        "x2": 317,
        "y2": 316
      },
      {
        "id": "w_l1_92",
        "x1": 78,
        "y1": 68,
        "x2": 78,
        "y2": 173
      },
      {
        "id": "w_l2_92",
        "x1": 78,
        "y1": 209,
        "x2": 78,
        "y2": 316
      },
      {
        "id": "w_r1_92",
        "x1": 317,
        "y1": 68,
        "x2": 317,
        "y2": 162
      },
      {
        "id": "bg_r_92",
        "x1": 317,
        "y1": 162,
        "x2": 317,
        "y2": 198,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_92",
        "x1": 317,
        "y1": 198,
        "x2": 317,
        "y2": 316
      },
      {
        "id": "iw1_92",
        "x1": 118,
        "y1": 118,
        "x2": 168,
        "y2": 118
      },
      {
        "id": "iw2_92",
        "x1": 227,
        "y1": 266,
        "x2": 277,
        "y2": 266
      },
      {
        "id": "rot_block_92",
        "x1": 205,
        "y1": 152,
        "x2": 245,
        "y2": 152
      }
    ],
    "arrows": [
      {
        "id": "arr_92_1",
        "type": "straight",
        "startX": 272,
        "startY": 180,
        "endX": 299,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_92_2",
        "type": "straight",
        "startX": 328,
        "startY": 250,
        "endX": 328,
        "endY": 226,
        "dir": "up"
      },
      {
        "id": "arr_92_3",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 316
          },
          {
            "x": 200,
            "y": 316
          },
          {
            "x": 200,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_92_4",
        "type": "straight",
        "startX": 328,
        "startY": 280,
        "endX": 328,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_92_5",
        "type": "straight",
        "startX": 120,
        "startY": 328,
        "endX": 96,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_92_6",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 208
          },
          {
            "x": 200,
            "y": 208
          },
          {
            "x": 200,
            "y": 232
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_92_7",
        "type": "straight",
        "startX": 322,
        "startY": 328,
        "endX": 298,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_92_8",
        "type": "straight",
        "startX": 328,
        "startY": 120,
        "endX": 328,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_92_9",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 298
          },
          {
            "x": 72,
            "y": 298
          },
          {
            "x": 72,
            "y": 322
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_92_10",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_92_11",
        "type": "straight",
        "startX": 200,
        "startY": 120,
        "endX": 200,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_92_12",
        "type": "straight",
        "startX": 328,
        "startY": 212,
        "endX": 328,
        "endY": 188,
        "dir": "up"
      },
      {
        "id": "arr_92_13",
        "type": "straight",
        "startX": 200,
        "startY": 150,
        "endX": 200,
        "endY": 174,
        "dir": "down"
      },
      {
        "id": "arr_92_14",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_92_15",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_92_16",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 262
          },
          {
            "x": 200,
            "y": 262
          },
          {
            "x": 200,
            "y": 286
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_92_17",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 84
          },
          {
            "x": 220,
            "y": 84
          },
          {
            "x": 220,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_92_18",
        "type": "straight",
        "startX": 250,
        "startY": 328,
        "endX": 226,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_92_19",
        "type": "straight",
        "startX": 174,
        "startY": 328,
        "endX": 150,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_92_20",
        "type": "straight",
        "startX": 328,
        "startY": 174,
        "endX": 328,
        "endY": 150,
        "dir": "up"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_92",
        "x": 225,
        "y": 180,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 93,
    "name": "Labyrinth 93",
    "walls": [
      {
        "id": "w_t1_93",
        "x1": 83,
        "y1": 81,
        "x2": 193,
        "y2": 81
      },
      {
        "id": "w_t2_93",
        "x1": 229,
        "y1": 81,
        "x2": 323,
        "y2": 81
      },
      {
        "id": "w_b1_93",
        "x1": 83,
        "y1": 324,
        "x2": 190,
        "y2": 324
      },
      {
        "id": "w_b2_93",
        "x1": 226,
        "y1": 324,
        "x2": 323,
        "y2": 324
      },
      {
        "id": "w_l1_93",
        "x1": 83,
        "y1": 81,
        "x2": 83,
        "y2": 185
      },
      {
        "id": "w_l2_93",
        "x1": 83,
        "y1": 221,
        "x2": 83,
        "y2": 324
      },
      {
        "id": "w_r1_93",
        "x1": 323,
        "y1": 81,
        "x2": 323,
        "y2": 184
      },
      {
        "id": "bg_r_93",
        "x1": 323,
        "y1": 184,
        "x2": 323,
        "y2": 220,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_93",
        "x1": 323,
        "y1": 220,
        "x2": 323,
        "y2": 324
      },
      {
        "id": "iw1_93",
        "x1": 118,
        "y1": 157,
        "x2": 288,
        "y2": 157
      },
      {
        "id": "iw2_93",
        "x1": 118,
        "y1": 247,
        "x2": 288,
        "y2": 247
      },
      {
        "id": "rot_block_93",
        "x1": 211,
        "y1": 174,
        "x2": 251,
        "y2": 174
      }
    ],
    "arrows": [
      {
        "id": "arr_93_1",
        "type": "straight",
        "startX": 278,
        "startY": 202,
        "endX": 305,
        "endY": 202,
        "dir": "right"
      },
      {
        "id": "arr_93_2",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 286
          },
          {
            "x": 72,
            "y": 286
          },
          {
            "x": 72,
            "y": 262
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_93_3",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 316
          },
          {
            "x": 220,
            "y": 316
          },
          {
            "x": 220,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_93_4",
        "type": "straight",
        "startX": 250,
        "startY": 200,
        "endX": 226,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_93_5",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_93_6",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 102
          },
          {
            "x": 72,
            "y": 102
          },
          {
            "x": 72,
            "y": 78
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_93_7",
        "type": "straight",
        "startX": 150,
        "startY": 220,
        "endX": 174,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_93_8",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 212
          },
          {
            "x": 72,
            "y": 212
          },
          {
            "x": 72,
            "y": 188
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_93_9",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_93_10",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_93_11",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_93_12",
        "type": "straight",
        "startX": 192,
        "startY": 200,
        "endX": 168,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_93_13",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_93_14",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 156
          },
          {
            "x": 72,
            "y": 156
          },
          {
            "x": 72,
            "y": 132
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_93_15",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_93_16",
        "type": "straight",
        "startX": 286,
        "startY": 220,
        "endX": 262,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_93_17",
        "type": "straight",
        "startX": 188,
        "startY": 220,
        "endX": 212,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_93_18",
        "type": "straight",
        "startX": 220,
        "startY": 84,
        "endX": 220,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_93_19",
        "type": "straight",
        "startX": 96,
        "startY": 220,
        "endX": 120,
        "endY": 220,
        "dir": "right"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_93",
        "x": 231,
        "y": 202,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 94,
    "name": "Labyrinth 94",
    "walls": [
      {
        "id": "w_t1_94",
        "x1": 68,
        "y1": 74,
        "x2": 188,
        "y2": 74
      },
      {
        "id": "bg_t_94",
        "x1": 188,
        "y1": 74,
        "x2": 224,
        "y2": 74,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_94",
        "x1": 224,
        "y1": 74,
        "x2": 330,
        "y2": 74
      },
      {
        "id": "w_b1_94",
        "x1": 68,
        "y1": 331,
        "x2": 190,
        "y2": 331
      },
      {
        "id": "w_b2_94",
        "x1": 226,
        "y1": 331,
        "x2": 330,
        "y2": 331
      },
      {
        "id": "w_l1_94",
        "x1": 68,
        "y1": 74,
        "x2": 68,
        "y2": 186
      },
      {
        "id": "w_l2_94",
        "x1": 68,
        "y1": 222,
        "x2": 68,
        "y2": 331
      },
      {
        "id": "w_r1_94",
        "x1": 330,
        "y1": 74,
        "x2": 330,
        "y2": 195
      },
      {
        "id": "w_r2_94",
        "x1": 330,
        "y1": 231,
        "x2": 330,
        "y2": 331
      },
      {
        "id": "iw1_94",
        "x1": 164,
        "y1": 167,
        "x2": 234,
        "y2": 167
      },
      {
        "id": "iw2_94",
        "x1": 234,
        "y1": 167,
        "x2": 234,
        "y2": 237
      },
      {
        "id": "iw3_94",
        "x1": 164,
        "y1": 237,
        "x2": 234,
        "y2": 237
      },
      {
        "id": "rot_block_94",
        "x1": 207,
        "y1": 185,
        "x2": 247,
        "y2": 185
      }
    ],
    "arrows": [
      {
        "id": "arr_94_1",
        "type": "straight",
        "startX": 206,
        "startY": 119,
        "endX": 206,
        "endY": 92,
        "dir": "up"
      },
      {
        "id": "arr_94_2",
        "type": "straight",
        "startX": 244,
        "startY": 220,
        "endX": 268,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_94_3",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_94_4",
        "type": "straight",
        "startX": 316,
        "startY": 220,
        "endX": 340,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_94_5",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 316
          },
          {
            "x": 220,
            "y": 316
          },
          {
            "x": 220,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_94_6",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_94_7",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_94_8",
        "type": "straight",
        "startX": 200,
        "startY": 244,
        "endX": 200,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_94_9",
        "type": "straight",
        "startX": 192,
        "startY": 200,
        "endX": 168,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_94",
        "x": 227,
        "y": 213,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 95,
    "name": "Labyrinth 95",
    "walls": [
      {
        "id": "w_t1_95",
        "x1": 74,
        "y1": 67,
        "x2": 182,
        "y2": 67
      },
      {
        "id": "bg_t_95",
        "x1": 182,
        "y1": 67,
        "x2": 218,
        "y2": 67,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_95",
        "x1": 218,
        "y1": 67,
        "x2": 317,
        "y2": 67
      },
      {
        "id": "w_b1_95",
        "x1": 74,
        "y1": 318,
        "x2": 165,
        "y2": 318
      },
      {
        "id": "w_b2_95",
        "x1": 201,
        "y1": 318,
        "x2": 317,
        "y2": 318
      },
      {
        "id": "w_l1_95",
        "x1": 74,
        "y1": 67,
        "x2": 74,
        "y2": 177
      },
      {
        "id": "w_l2_95",
        "x1": 74,
        "y1": 213,
        "x2": 74,
        "y2": 318
      },
      {
        "id": "w_r1_95",
        "x1": 317,
        "y1": 67,
        "x2": 317,
        "y2": 171
      },
      {
        "id": "w_r2_95",
        "x1": 317,
        "y1": 207,
        "x2": 317,
        "y2": 318
      },
      {
        "id": "iw1_95",
        "x1": 150,
        "y1": 102,
        "x2": 150,
        "y2": 283
      },
      {
        "id": "iw2_95",
        "x1": 240,
        "y1": 102,
        "x2": 240,
        "y2": 283
      },
      {
        "id": "rot_block_95",
        "x1": 203,
        "y1": 161,
        "x2": 243,
        "y2": 161
      }
    ],
    "arrows": [
      {
        "id": "arr_95_1",
        "type": "straight",
        "startX": 200,
        "startY": 112,
        "endX": 200,
        "endY": 85,
        "dir": "up"
      },
      {
        "id": "arr_95_2",
        "type": "straight",
        "startX": 138,
        "startY": 328,
        "endX": 114,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_95_3",
        "type": "straight",
        "startX": 180,
        "startY": 208,
        "endX": 180,
        "endY": 232,
        "dir": "down"
      },
      {
        "id": "arr_95_4",
        "type": "straight",
        "startX": 192,
        "startY": 328,
        "endX": 168,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_95_5",
        "type": "straight",
        "startX": 180,
        "startY": 150,
        "endX": 180,
        "endY": 174,
        "dir": "down"
      },
      {
        "id": "arr_95_6",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_95_7",
        "type": "straight",
        "startX": 328,
        "startY": 96,
        "endX": 328,
        "endY": 120,
        "dir": "down"
      },
      {
        "id": "arr_95_8",
        "type": "straight",
        "startX": 340,
        "startY": 328,
        "endX": 316,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_95_9",
        "type": "straight",
        "startX": 250,
        "startY": 328,
        "endX": 226,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_95_10",
        "type": "straight",
        "startX": 180,
        "startY": 280,
        "endX": 180,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_95_11",
        "type": "straight",
        "startX": 328,
        "startY": 280,
        "endX": 328,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_95_12",
        "type": "straight",
        "startX": 180,
        "startY": 96,
        "endX": 180,
        "endY": 120,
        "dir": "down"
      },
      {
        "id": "arr_95_13",
        "type": "straight",
        "startX": 328,
        "startY": 226,
        "endX": 328,
        "endY": 250,
        "dir": "down"
      },
      {
        "id": "arr_95_14",
        "type": "straight",
        "startX": 328,
        "startY": 188,
        "endX": 328,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_95_15",
        "type": "straight",
        "startX": 328,
        "startY": 150,
        "endX": 328,
        "endY": 174,
        "dir": "down"
      },
      {
        "id": "arr_95_16",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_95_17",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_95_18",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_95",
        "x": 223,
        "y": 189,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 96,
    "name": "Labyrinth 96",
    "walls": [
      {
        "id": "w_t1_96",
        "x1": 79,
        "y1": 80,
        "x2": 187,
        "y2": 80
      },
      {
        "id": "bg_t_96",
        "x1": 187,
        "y1": 80,
        "x2": 223,
        "y2": 80,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_96",
        "x1": 223,
        "y1": 80,
        "x2": 323,
        "y2": 80
      },
      {
        "id": "w_b1_96",
        "x1": 79,
        "y1": 325,
        "x2": 175,
        "y2": 325
      },
      {
        "id": "w_b2_96",
        "x1": 211,
        "y1": 325,
        "x2": 323,
        "y2": 325
      },
      {
        "id": "w_l1_96",
        "x1": 79,
        "y1": 80,
        "x2": 79,
        "y2": 189
      },
      {
        "id": "w_l2_96",
        "x1": 79,
        "y1": 225,
        "x2": 79,
        "y2": 325
      },
      {
        "id": "w_r1_96",
        "x1": 323,
        "y1": 80,
        "x2": 323,
        "y2": 192
      },
      {
        "id": "w_r2_96",
        "x1": 323,
        "y1": 228,
        "x2": 323,
        "y2": 325
      },
      {
        "id": "iw1_96",
        "x1": 156,
        "y1": 157,
        "x2": 246,
        "y2": 157
      },
      {
        "id": "iw2_96",
        "x1": 246,
        "y1": 157,
        "x2": 246,
        "y2": 247
      },
      {
        "id": "iw3_96",
        "x1": 156,
        "y1": 247,
        "x2": 246,
        "y2": 247
      },
      {
        "id": "rot_block_96",
        "x1": 209,
        "y1": 182,
        "x2": 249,
        "y2": 182
      }
    ],
    "arrows": [
      {
        "id": "arr_96_1",
        "type": "straight",
        "startX": 205,
        "startY": 125,
        "endX": 205,
        "endY": 98,
        "dir": "up"
      },
      {
        "id": "arr_96_2",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_96_3",
        "type": "straight",
        "startX": 78,
        "startY": 220,
        "endX": 102,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_96_4",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_96_5",
        "type": "straight",
        "startX": 200,
        "startY": 262,
        "endX": 200,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_96_6",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_96_7",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 316
          },
          {
            "x": 200,
            "y": 316
          },
          {
            "x": 200,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_96_8",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_96_9",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_96_10",
        "type": "straight",
        "startX": 232,
        "startY": 200,
        "endX": 208,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_96_11",
        "type": "straight",
        "startX": 316,
        "startY": 220,
        "endX": 340,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_96_12",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_96_13",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_96_14",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_96",
        "x": 229,
        "y": 210,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 97,
    "name": "Labyrinth 97",
    "walls": [
      {
        "id": "w_t1_97",
        "x1": 84,
        "y1": 73,
        "x2": 192,
        "y2": 73
      },
      {
        "id": "bg_t_97",
        "x1": 192,
        "y1": 73,
        "x2": 228,
        "y2": 73,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_97",
        "x1": 228,
        "y1": 73,
        "x2": 330,
        "y2": 73
      },
      {
        "id": "w_b1_97",
        "x1": 84,
        "y1": 332,
        "x2": 185,
        "y2": 332
      },
      {
        "id": "w_b2_97",
        "x1": 221,
        "y1": 332,
        "x2": 330,
        "y2": 332
      },
      {
        "id": "w_l1_97",
        "x1": 84,
        "y1": 73,
        "x2": 84,
        "y2": 190
      },
      {
        "id": "w_l2_97",
        "x1": 84,
        "y1": 226,
        "x2": 84,
        "y2": 332
      },
      {
        "id": "w_r1_97",
        "x1": 330,
        "y1": 73,
        "x2": 330,
        "y2": 178
      },
      {
        "id": "w_r2_97",
        "x1": 330,
        "y1": 214,
        "x2": 330,
        "y2": 332
      },
      {
        "id": "iw1_97",
        "x1": 124,
        "y1": 172,
        "x2": 290,
        "y2": 172
      },
      {
        "id": "iw2_97",
        "x1": 207,
        "y1": 172,
        "x2": 207,
        "y2": 292
      },
      {
        "id": "rot_block_97",
        "x1": 215,
        "y1": 168,
        "x2": 255,
        "y2": 168
      }
    ],
    "arrows": [
      {
        "id": "arr_97_1",
        "type": "straight",
        "startX": 235,
        "startY": 241,
        "endX": 235,
        "endY": 214,
        "dir": "up"
      },
      {
        "id": "arr_97_2",
        "type": "straight",
        "startX": 210,
        "startY": 118,
        "endX": 210,
        "endY": 91,
        "dir": "up"
      },
      {
        "id": "arr_97_3",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 226
          },
          {
            "x": 72,
            "y": 226
          },
          {
            "x": 72,
            "y": 250
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_97_4",
        "type": "straight",
        "startX": 72,
        "startY": 212,
        "endX": 72,
        "endY": 188,
        "dir": "up"
      },
      {
        "id": "arr_97_5",
        "type": "straight",
        "startX": 256,
        "startY": 304,
        "endX": 256,
        "endY": 280,
        "dir": "up"
      },
      {
        "id": "arr_97_6",
        "type": "straight",
        "startX": 322,
        "startY": 200,
        "endX": 298,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_97_7",
        "type": "straight",
        "startX": 256,
        "startY": 250,
        "endX": 256,
        "endY": 226,
        "dir": "up"
      },
      {
        "id": "arr_97_8",
        "type": "straight",
        "startX": 72,
        "startY": 174,
        "endX": 72,
        "endY": 150,
        "dir": "up"
      },
      {
        "id": "arr_97_9",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_97_10",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_97_11",
        "type": "straight",
        "startX": 238,
        "startY": 322,
        "endX": 238,
        "endY": 298,
        "dir": "up"
      },
      {
        "id": "arr_97_12",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_97_13",
        "type": "straight",
        "startX": 220,
        "startY": 268,
        "endX": 220,
        "endY": 244,
        "dir": "up"
      },
      {
        "id": "arr_97_14",
        "type": "straight",
        "startX": 220,
        "startY": 322,
        "endX": 220,
        "endY": 298,
        "dir": "up"
      },
      {
        "id": "arr_97_15",
        "type": "straight",
        "startX": 102,
        "startY": 220,
        "endX": 78,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_97_16",
        "type": "straight",
        "startX": 192,
        "startY": 200,
        "endX": 168,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_97_17",
        "type": "straight",
        "startX": 268,
        "startY": 180,
        "endX": 244,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_97_18",
        "type": "straight",
        "startX": 220,
        "startY": 232,
        "endX": 220,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_97_19",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_97",
        "x": 235,
        "y": 196,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 98,
    "name": "Labyrinth 98",
    "walls": [
      {
        "id": "w_t1_98",
        "x1": 69,
        "y1": 66,
        "x2": 176,
        "y2": 66
      },
      {
        "id": "w_t2_98",
        "x1": 212,
        "y1": 66,
        "x2": 317,
        "y2": 66
      },
      {
        "id": "w_b1_98",
        "x1": 69,
        "y1": 319,
        "x2": 176,
        "y2": 319
      },
      {
        "id": "w_b2_98",
        "x1": 212,
        "y1": 319,
        "x2": 317,
        "y2": 319
      },
      {
        "id": "w_l1_98",
        "x1": 69,
        "y1": 66,
        "x2": 69,
        "y2": 181
      },
      {
        "id": "w_l2_98",
        "x1": 69,
        "y1": 217,
        "x2": 69,
        "y2": 319
      },
      {
        "id": "w_r1_98",
        "x1": 317,
        "y1": 66,
        "x2": 317,
        "y2": 179
      },
      {
        "id": "bg_r_98",
        "x1": 317,
        "y1": 179,
        "x2": 317,
        "y2": 215,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_98",
        "x1": 317,
        "y1": 215,
        "x2": 317,
        "y2": 319
      },
      {
        "id": "iw1_98",
        "x1": 104,
        "y1": 147,
        "x2": 282,
        "y2": 147
      },
      {
        "id": "iw2_98",
        "x1": 104,
        "y1": 237,
        "x2": 282,
        "y2": 237
      },
      {
        "id": "rot_block_98",
        "x1": 201,
        "y1": 169,
        "x2": 241,
        "y2": 169
      }
    ],
    "arrows": [
      {
        "id": "arr_98_1",
        "type": "straight",
        "startX": 272,
        "startY": 197,
        "endX": 299,
        "endY": 197,
        "dir": "right"
      },
      {
        "id": "arr_98_2",
        "type": "straight",
        "startX": 268,
        "startY": 200,
        "endX": 244,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_98_3",
        "type": "straight",
        "startX": 168,
        "startY": 180,
        "endX": 192,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_98_4",
        "type": "straight",
        "startX": 298,
        "startY": 328,
        "endX": 322,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_98_5",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 102
          },
          {
            "x": 200,
            "y": 102
          },
          {
            "x": 200,
            "y": 78
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_98_6",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 316
          },
          {
            "x": 200,
            "y": 316
          },
          {
            "x": 200,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_98_7",
        "type": "straight",
        "startX": 328,
        "startY": 132,
        "endX": 328,
        "endY": 156,
        "dir": "down"
      },
      {
        "id": "arr_98_8",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_98_9",
        "type": "straight",
        "startX": 114,
        "startY": 200,
        "endX": 138,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_98_10",
        "type": "straight",
        "startX": 328,
        "startY": 188,
        "endX": 328,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_98_11",
        "type": "straight",
        "startX": 200,
        "startY": 232,
        "endX": 200,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_98_12",
        "type": "straight",
        "startX": 286,
        "startY": 180,
        "endX": 262,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_98_13",
        "type": "straight",
        "startX": 96,
        "startY": 180,
        "endX": 120,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_98_14",
        "type": "straight",
        "startX": 200,
        "startY": 262,
        "endX": 200,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_98_15",
        "type": "straight",
        "startX": 328,
        "startY": 244,
        "endX": 328,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_98_16",
        "type": "straight",
        "startX": 250,
        "startY": 180,
        "endX": 226,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_98_17",
        "type": "straight",
        "startX": 328,
        "startY": 120,
        "endX": 328,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_98_18",
        "type": "straight",
        "startX": 180,
        "startY": 84,
        "endX": 180,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_98_19",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_98_20",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_98",
        "x": 221,
        "y": 197,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 99,
    "name": "Labyrinth 99",
    "walls": [
      {
        "id": "w_t1_99",
        "x1": 75,
        "y1": 79,
        "x2": 181,
        "y2": 79
      },
      {
        "id": "w_t2_99",
        "x1": 217,
        "y1": 79,
        "x2": 323,
        "y2": 79
      },
      {
        "id": "w_b1_99",
        "x1": 75,
        "y1": 326,
        "x2": 186,
        "y2": 326
      },
      {
        "id": "w_b2_99",
        "x1": 222,
        "y1": 326,
        "x2": 323,
        "y2": 326
      },
      {
        "id": "w_l1_99",
        "x1": 75,
        "y1": 79,
        "x2": 75,
        "y2": 193
      },
      {
        "id": "w_l2_99",
        "x1": 75,
        "y1": 229,
        "x2": 75,
        "y2": 326
      },
      {
        "id": "w_r1_99",
        "x1": 323,
        "y1": 79,
        "x2": 323,
        "y2": 174
      },
      {
        "id": "bg_r_99",
        "x1": 323,
        "y1": 174,
        "x2": 323,
        "y2": 210,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_99",
        "x1": 323,
        "y1": 210,
        "x2": 323,
        "y2": 326
      },
      {
        "id": "iw1_99",
        "x1": 120,
        "y1": 202,
        "x2": 174,
        "y2": 202
      },
      {
        "id": "iw2_99",
        "x1": 224,
        "y1": 202,
        "x2": 278,
        "y2": 202
      },
      {
        "id": "iw3_99",
        "x1": 199,
        "y1": 124,
        "x2": 199,
        "y2": 177
      },
      {
        "id": "iw4_99",
        "x1": 199,
        "y1": 227,
        "x2": 199,
        "y2": 281
      },
      {
        "id": "rot_block_99",
        "x1": 207,
        "y1": 164,
        "x2": 247,
        "y2": 164
      }
    ],
    "arrows": [
      {
        "id": "arr_99_1",
        "type": "straight",
        "startX": 278,
        "startY": 192,
        "endX": 305,
        "endY": 192,
        "dir": "right"
      },
      {
        "id": "arr_99_2",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_99_3",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_99_4",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_99_5",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_99_6",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_99_7",
        "type": "straight",
        "startX": 200,
        "startY": 102,
        "endX": 200,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_99_8",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_99",
        "x": 227,
        "y": 192,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 100,
    "name": "Labyrinth 100",
    "walls": [
      {
        "id": "w_t1_100",
        "x1": 80,
        "y1": 72,
        "x2": 185,
        "y2": 72
      },
      {
        "id": "w_t2_100",
        "x1": 221,
        "y1": 72,
        "x2": 330,
        "y2": 72
      },
      {
        "id": "w_b1_100",
        "x1": 80,
        "y1": 333,
        "x2": 196,
        "y2": 333
      },
      {
        "id": "w_b2_100",
        "x1": 232,
        "y1": 333,
        "x2": 330,
        "y2": 333
      },
      {
        "id": "w_l1_100",
        "x1": 80,
        "y1": 72,
        "x2": 80,
        "y2": 194
      },
      {
        "id": "w_l2_100",
        "x1": 80,
        "y1": 230,
        "x2": 80,
        "y2": 333
      },
      {
        "id": "w_r1_100",
        "x1": 330,
        "y1": 72,
        "x2": 330,
        "y2": 186
      },
      {
        "id": "bg_r_100",
        "x1": 330,
        "y1": 186,
        "x2": 330,
        "y2": 222,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_100",
        "x1": 330,
        "y1": 222,
        "x2": 330,
        "y2": 333
      },
      {
        "id": "iw1_100",
        "x1": 110,
        "y1": 127,
        "x2": 265,
        "y2": 127
      },
      {
        "id": "iw2_100",
        "x1": 145,
        "y1": 278,
        "x2": 300,
        "y2": 278
      },
      {
        "id": "rot_block_100",
        "x1": 213,
        "y1": 176,
        "x2": 253,
        "y2": 176
      }
    ],
    "arrows": [
      {
        "id": "arr_100_1",
        "type": "straight",
        "startX": 233,
        "startY": 249,
        "endX": 233,
        "endY": 222,
        "dir": "up"
      },
      {
        "id": "arr_100_2",
        "type": "straight",
        "startX": 285,
        "startY": 204,
        "endX": 312,
        "endY": 204,
        "dir": "right"
      },
      {
        "id": "arr_100_3",
        "type": "straight",
        "startX": 132,
        "startY": 200,
        "endX": 156,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_100_4",
        "type": "straight",
        "startX": 220,
        "startY": 232,
        "endX": 220,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_100_5",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_100_6",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_100_7",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 316
          },
          {
            "x": 220,
            "y": 316
          },
          {
            "x": 220,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_100_8",
        "type": "straight",
        "startX": 96,
        "startY": 220,
        "endX": 120,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_100_9",
        "type": "straight",
        "startX": 268,
        "startY": 200,
        "endX": 244,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_100_10",
        "type": "straight",
        "startX": 304,
        "startY": 220,
        "endX": 280,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_100_11",
        "type": "straight",
        "startX": 150,
        "startY": 220,
        "endX": 174,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_100_12",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_100_13",
        "type": "straight",
        "startX": 200,
        "startY": 120,
        "endX": 200,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_100_14",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_100_15",
        "type": "straight",
        "startX": 220,
        "startY": 268,
        "endX": 220,
        "endY": 244,
        "dir": "up"
      },
      {
        "id": "arr_100_16",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_100",
        "x": 233,
        "y": 204,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  }
];

export const HANDCRAFTED_LEVELS = ALL_100_LEVELS.slice(0, 5);

// 30 Verified Challenge Levels with extreme difficulty (Hard has up to 24 arrows + Rotatable Deflector Gates)
export const CHALLENGE_LEVELS = {
  easy: [
  {
    "id": 1,
    "name": "Challenge EASY 1",
    "walls": [
      {
        "id": "w_t1_1",
        "x1": 77,
        "y1": 79,
        "x2": 192,
        "y2": 79
      },
      {
        "id": "w_t2_1",
        "x1": 228,
        "y1": 79,
        "x2": 329,
        "y2": 79
      },
      {
        "id": "w_b1_1",
        "x1": 77,
        "y1": 332,
        "x2": 187,
        "y2": 332
      },
      {
        "id": "w_b2_1",
        "x1": 223,
        "y1": 332,
        "x2": 329,
        "y2": 332
      },
      {
        "id": "w_l1_1",
        "x1": 77,
        "y1": 79,
        "x2": 77,
        "y2": 181
      },
      {
        "id": "w_l2_1",
        "x1": 77,
        "y1": 217,
        "x2": 77,
        "y2": 332
      },
      {
        "id": "w_r1_1",
        "x1": 329,
        "y1": 79,
        "x2": 329,
        "y2": 185
      },
      {
        "id": "w_r2_1",
        "x1": 329,
        "y1": 221,
        "x2": 329,
        "y2": 332
      },
      {
        "id": "iw1_1",
        "x1": 158,
        "y1": 114,
        "x2": 158,
        "y2": 297
      },
      {
        "id": "iw2_1",
        "x1": 248,
        "y1": 114,
        "x2": 248,
        "y2": 297
      }
    ],
    "arrows": [
      {
        "id": "arr_1_1",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_1_2",
        "type": "straight",
        "startX": 200,
        "startY": 60,
        "endX": 200,
        "endY": 84,
        "dir": "down"
      },
      {
        "id": "arr_1_3",
        "type": "straight",
        "startX": 220,
        "startY": 84,
        "endX": 220,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_1_4",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_1_5",
        "type": "straight",
        "startX": 200,
        "startY": 168,
        "endX": 200,
        "endY": 192,
        "dir": "down"
      },
      {
        "id": "arr_1_6",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_1_7",
        "type": "straight",
        "startX": 298,
        "startY": 200,
        "endX": 322,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_1_8",
        "type": "straight",
        "startX": 200,
        "startY": 244,
        "endX": 200,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_1_9",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_1_10",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_1_11",
        "type": "straight",
        "startX": 200,
        "startY": 114,
        "endX": 200,
        "endY": 138,
        "dir": "down"
      },
      {
        "id": "arr_1_12",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 2,
    "name": "Challenge EASY 2",
    "walls": [
      {
        "id": "w_t1_2",
        "x1": 82,
        "y1": 72,
        "x2": 187,
        "y2": 72
      },
      {
        "id": "w_t2_2",
        "x1": 223,
        "y1": 72,
        "x2": 316,
        "y2": 72
      },
      {
        "id": "w_b1_2",
        "x1": 82,
        "y1": 319,
        "x2": 187,
        "y2": 319
      },
      {
        "id": "w_b2_2",
        "x1": 223,
        "y1": 319,
        "x2": 316,
        "y2": 319
      },
      {
        "id": "w_l1_2",
        "x1": 82,
        "y1": 72,
        "x2": 82,
        "y2": 173
      },
      {
        "id": "w_l2_2",
        "x1": 82,
        "y1": 209,
        "x2": 82,
        "y2": 319
      },
      {
        "id": "w_r1_2",
        "x1": 316,
        "y1": 72,
        "x2": 316,
        "y2": 186
      },
      {
        "id": "w_r2_2",
        "x1": 316,
        "y1": 222,
        "x2": 316,
        "y2": 319
      },
      {
        "id": "iw1_2",
        "x1": 154,
        "y1": 107,
        "x2": 154,
        "y2": 284
      },
      {
        "id": "iw2_2",
        "x1": 244,
        "y1": 107,
        "x2": 244,
        "y2": 284
      }
    ],
    "arrows": [
      {
        "id": "arr_2_1",
        "type": "straight",
        "startX": 200,
        "startY": 114,
        "endX": 200,
        "endY": 138,
        "dir": "down"
      },
      {
        "id": "arr_2_2",
        "type": "straight",
        "startX": 72,
        "startY": 132,
        "endX": 72,
        "endY": 156,
        "dir": "down"
      },
      {
        "id": "arr_2_3",
        "type": "straight",
        "startX": 72,
        "startY": 208,
        "endX": 72,
        "endY": 232,
        "dir": "down"
      },
      {
        "id": "arr_2_4",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_2_5",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_2_6",
        "type": "straight",
        "startX": 328,
        "startY": 268,
        "endX": 328,
        "endY": 244,
        "dir": "up"
      },
      {
        "id": "arr_2_7",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 280
          },
          {
            "x": 72,
            "y": 280
          },
          {
            "x": 72,
            "y": 304
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_2_8",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_2_9",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_2_10",
        "type": "straight",
        "startX": 280,
        "startY": 200,
        "endX": 304,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_2_11",
        "type": "straight",
        "startX": 200,
        "startY": 262,
        "endX": 200,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_2_12",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_2_13",
        "type": "straight",
        "startX": 328,
        "startY": 174,
        "endX": 328,
        "endY": 150,
        "dir": "up"
      },
      {
        "id": "arr_2_14",
        "type": "straight",
        "startX": 200,
        "startY": 60,
        "endX": 200,
        "endY": 84,
        "dir": "down"
      },
      {
        "id": "arr_2_15",
        "type": "straight",
        "startX": 200,
        "startY": 188,
        "endX": 200,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_2_16",
        "type": "straight",
        "startX": 328,
        "startY": 212,
        "endX": 328,
        "endY": 188,
        "dir": "up"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 3,
    "name": "Challenge EASY 3",
    "walls": [
      {
        "id": "w_t1_3",
        "x1": 67,
        "y1": 65,
        "x2": 181,
        "y2": 65
      },
      {
        "id": "w_t2_3",
        "x1": 217,
        "y1": 65,
        "x2": 323,
        "y2": 65
      },
      {
        "id": "w_b1_3",
        "x1": 67,
        "y1": 326,
        "x2": 188,
        "y2": 326
      },
      {
        "id": "w_b2_3",
        "x1": 224,
        "y1": 326,
        "x2": 323,
        "y2": 326
      },
      {
        "id": "w_l1_3",
        "x1": 67,
        "y1": 65,
        "x2": 67,
        "y2": 174
      },
      {
        "id": "w_l2_3",
        "x1": 67,
        "y1": 210,
        "x2": 67,
        "y2": 326
      },
      {
        "id": "w_r1_3",
        "x1": 323,
        "y1": 65,
        "x2": 323,
        "y2": 171
      },
      {
        "id": "w_r2_3",
        "x1": 323,
        "y1": 207,
        "x2": 323,
        "y2": 326
      },
      {
        "id": "iw1_3",
        "x1": 112,
        "y1": 195,
        "x2": 170,
        "y2": 195
      },
      {
        "id": "iw2_3",
        "x1": 220,
        "y1": 195,
        "x2": 278,
        "y2": 195
      },
      {
        "id": "iw3_3",
        "x1": 195,
        "y1": 110,
        "x2": 195,
        "y2": 170
      },
      {
        "id": "iw4_3",
        "x1": 195,
        "y1": 220,
        "x2": 195,
        "y2": 281
      }
    ],
    "arrows": [
      {
        "id": "arr_3_1",
        "type": "straight",
        "startX": 200,
        "startY": 120,
        "endX": 200,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_3_2",
        "type": "straight",
        "startX": 220,
        "startY": 316,
        "endX": 220,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_3_3",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_3_4",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_3_5",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_3_6",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_3_7",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_3_8",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 4,
    "name": "Challenge EASY 4",
    "walls": [
      {
        "id": "w_t1_4",
        "x1": 73,
        "y1": 78,
        "x2": 186,
        "y2": 78
      },
      {
        "id": "w_t2_4",
        "x1": 222,
        "y1": 78,
        "x2": 329,
        "y2": 78
      },
      {
        "id": "w_b1_4",
        "x1": 73,
        "y1": 334,
        "x2": 172,
        "y2": 334
      },
      {
        "id": "w_b2_4",
        "x1": 208,
        "y1": 334,
        "x2": 329,
        "y2": 334
      },
      {
        "id": "w_l1_4",
        "x1": 73,
        "y1": 78,
        "x2": 73,
        "y2": 187
      },
      {
        "id": "w_l2_4",
        "x1": 73,
        "y1": 223,
        "x2": 73,
        "y2": 334
      },
      {
        "id": "w_r1_4",
        "x1": 329,
        "y1": 78,
        "x2": 329,
        "y2": 194
      },
      {
        "id": "w_r2_4",
        "x1": 329,
        "y1": 230,
        "x2": 329,
        "y2": 334
      },
      {
        "id": "iw1_4",
        "x1": 118,
        "y1": 206,
        "x2": 176,
        "y2": 206
      },
      {
        "id": "iw2_4",
        "x1": 226,
        "y1": 206,
        "x2": 284,
        "y2": 206
      },
      {
        "id": "iw3_4",
        "x1": 201,
        "y1": 123,
        "x2": 201,
        "y2": 181
      },
      {
        "id": "iw4_4",
        "x1": 201,
        "y1": 231,
        "x2": 201,
        "y2": 289
      }
    ],
    "arrows": [
      {
        "id": "arr_4_1",
        "type": "straight",
        "startX": 208,
        "startY": 220,
        "endX": 232,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_4_2",
        "type": "straight",
        "startX": 150,
        "startY": 220,
        "endX": 174,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_4_3",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_4_4",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_4_5",
        "type": "straight",
        "startX": 298,
        "startY": 220,
        "endX": 322,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_4_6",
        "type": "straight",
        "startX": 96,
        "startY": 220,
        "endX": 120,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_4_7",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_4_8",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_4_9",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_4_10",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_4_11",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 5,
    "name": "Challenge EASY 5",
    "walls": [
      {
        "id": "w_t1_5",
        "x1": 78,
        "y1": 71,
        "x2": 180,
        "y2": 71
      },
      {
        "id": "w_t2_5",
        "x1": 216,
        "y1": 71,
        "x2": 316,
        "y2": 71
      },
      {
        "id": "w_b1_5",
        "x1": 78,
        "y1": 321,
        "x2": 172,
        "y2": 321
      },
      {
        "id": "w_b2_5",
        "x1": 208,
        "y1": 321,
        "x2": 316,
        "y2": 321
      },
      {
        "id": "w_l1_5",
        "x1": 78,
        "y1": 71,
        "x2": 78,
        "y2": 178
      },
      {
        "id": "w_l2_5",
        "x1": 78,
        "y1": 214,
        "x2": 78,
        "y2": 321
      },
      {
        "id": "w_r1_5",
        "x1": 316,
        "y1": 71,
        "x2": 316,
        "y2": 169
      },
      {
        "id": "w_r2_5",
        "x1": 316,
        "y1": 205,
        "x2": 316,
        "y2": 321
      },
      {
        "id": "iw1_5",
        "x1": 123,
        "y1": 196,
        "x2": 172,
        "y2": 196
      },
      {
        "id": "iw2_5",
        "x1": 222,
        "y1": 196,
        "x2": 271,
        "y2": 196
      },
      {
        "id": "iw3_5",
        "x1": 197,
        "y1": 116,
        "x2": 197,
        "y2": 171
      },
      {
        "id": "iw4_5",
        "x1": 197,
        "y1": 221,
        "x2": 197,
        "y2": 276
      }
    ],
    "arrows": [
      {
        "id": "arr_5_1",
        "type": "straight",
        "startX": 328,
        "startY": 208,
        "endX": 328,
        "endY": 232,
        "dir": "down"
      },
      {
        "id": "arr_5_2",
        "type": "straight",
        "startX": 188,
        "startY": 180,
        "endX": 212,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_5_3",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_5_4",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_5_5",
        "type": "straight",
        "startX": 328,
        "startY": 280,
        "endX": 328,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_5_6",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 84
          },
          {
            "x": 200,
            "y": 84
          },
          {
            "x": 200,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_5_7",
        "type": "straight",
        "startX": 328,
        "startY": 120,
        "endX": 328,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_5_8",
        "type": "straight",
        "startX": 328,
        "startY": 192,
        "endX": 328,
        "endY": 168,
        "dir": "up"
      },
      {
        "id": "arr_5_9",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_5_10",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_5_11",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_5_12",
        "type": "straight",
        "startX": 262,
        "startY": 180,
        "endX": 286,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_5_13",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_5_14",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_5_15",
        "type": "straight",
        "startX": 298,
        "startY": 328,
        "endX": 322,
        "endY": 328,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 6,
    "name": "Challenge EASY 6",
    "walls": [
      {
        "id": "w_t1_6",
        "x1": 83,
        "y1": 84,
        "x2": 185,
        "y2": 84
      },
      {
        "id": "w_t2_6",
        "x1": 221,
        "y1": 84,
        "x2": 323,
        "y2": 84
      },
      {
        "id": "w_b1_6",
        "x1": 83,
        "y1": 328,
        "x2": 182,
        "y2": 328
      },
      {
        "id": "w_b2_6",
        "x1": 218,
        "y1": 328,
        "x2": 323,
        "y2": 328
      },
      {
        "id": "w_l1_6",
        "x1": 83,
        "y1": 84,
        "x2": 83,
        "y2": 189
      },
      {
        "id": "w_l2_6",
        "x1": 83,
        "y1": 225,
        "x2": 83,
        "y2": 328
      },
      {
        "id": "w_r1_6",
        "x1": 323,
        "y1": 84,
        "x2": 323,
        "y2": 191
      },
      {
        "id": "w_r2_6",
        "x1": 323,
        "y1": 227,
        "x2": 323,
        "y2": 328
      },
      {
        "id": "iw1_6",
        "x1": 128,
        "y1": 206,
        "x2": 178,
        "y2": 206
      },
      {
        "id": "iw2_6",
        "x1": 228,
        "y1": 206,
        "x2": 278,
        "y2": 206
      },
      {
        "id": "iw3_6",
        "x1": 203,
        "y1": 129,
        "x2": 203,
        "y2": 181
      },
      {
        "id": "iw4_6",
        "x1": 203,
        "y1": 231,
        "x2": 203,
        "y2": 283
      }
    ],
    "arrows": [
      {
        "id": "arr_6_1",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_6_2",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 250
          },
          {
            "x": 72,
            "y": 250
          },
          {
            "x": 72,
            "y": 226
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_6_3",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 102
          },
          {
            "x": 72,
            "y": 102
          },
          {
            "x": 72,
            "y": 78
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_6_4",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 340
          },
          {
            "x": 72,
            "y": 340
          },
          {
            "x": 72,
            "y": 316
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_6_5",
        "type": "straight",
        "startX": 132,
        "startY": 72,
        "endX": 156,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_6_6",
        "type": "straight",
        "startX": 72,
        "startY": 174,
        "endX": 72,
        "endY": 150,
        "dir": "up"
      },
      {
        "id": "arr_6_7",
        "type": "straight",
        "startX": 188,
        "startY": 72,
        "endX": 212,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_6_8",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_6_9",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_6_10",
        "type": "straight",
        "startX": 72,
        "startY": 212,
        "endX": 72,
        "endY": 188,
        "dir": "up"
      },
      {
        "id": "arr_6_11",
        "type": "straight",
        "startX": 226,
        "startY": 72,
        "endX": 250,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_6_12",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_6_13",
        "type": "straight",
        "startX": 78,
        "startY": 72,
        "endX": 102,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_6_14",
        "type": "straight",
        "startX": 200,
        "startY": 120,
        "endX": 200,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_6_15",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_6_16",
        "type": "straight",
        "startX": 316,
        "startY": 220,
        "endX": 340,
        "endY": 220,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 7,
    "name": "Challenge EASY 7",
    "walls": [
      {
        "id": "w_t1_7",
        "x1": 68,
        "y1": 77,
        "x2": 179,
        "y2": 77
      },
      {
        "id": "w_t2_7",
        "x1": 215,
        "y1": 77,
        "x2": 329,
        "y2": 77
      },
      {
        "id": "w_b1_7",
        "x1": 68,
        "y1": 335,
        "x2": 182,
        "y2": 335
      },
      {
        "id": "w_b2_7",
        "x1": 218,
        "y1": 335,
        "x2": 329,
        "y2": 335
      },
      {
        "id": "w_l1_7",
        "x1": 68,
        "y1": 77,
        "x2": 68,
        "y2": 191
      },
      {
        "id": "w_l2_7",
        "x1": 68,
        "y1": 227,
        "x2": 68,
        "y2": 335
      },
      {
        "id": "w_r1_7",
        "x1": 329,
        "y1": 77,
        "x2": 329,
        "y2": 176
      },
      {
        "id": "w_r2_7",
        "x1": 329,
        "y1": 212,
        "x2": 329,
        "y2": 335
      },
      {
        "id": "iw1_7",
        "x1": 163,
        "y1": 171,
        "x2": 233,
        "y2": 171
      },
      {
        "id": "iw2_7",
        "x1": 233,
        "y1": 171,
        "x2": 233,
        "y2": 241
      },
      {
        "id": "iw3_7",
        "x1": 163,
        "y1": 241,
        "x2": 233,
        "y2": 241
      }
    ],
    "arrows": [
      {
        "id": "arr_7_1",
        "type": "straight",
        "startX": 280,
        "startY": 200,
        "endX": 304,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_7_2",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 84
          },
          {
            "x": 200,
            "y": 84
          },
          {
            "x": 200,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_7_3",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_7_4",
        "type": "straight",
        "startX": 200,
        "startY": 280,
        "endX": 200,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_7_5",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_7_6",
        "type": "straight",
        "startX": 200,
        "startY": 138,
        "endX": 200,
        "endY": 114,
        "dir": "up"
      },
      {
        "id": "arr_7_7",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_7_8",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_7_9",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 8,
    "name": "Challenge EASY 8",
    "walls": [
      {
        "id": "w_t1_8",
        "x1": 74,
        "y1": 70,
        "x2": 174,
        "y2": 70
      },
      {
        "id": "w_t2_8",
        "x1": 210,
        "y1": 70,
        "x2": 316,
        "y2": 70
      },
      {
        "id": "w_b1_8",
        "x1": 74,
        "y1": 322,
        "x2": 183,
        "y2": 322
      },
      {
        "id": "w_b2_8",
        "x1": 219,
        "y1": 322,
        "x2": 316,
        "y2": 322
      },
      {
        "id": "w_l1_8",
        "x1": 74,
        "y1": 70,
        "x2": 74,
        "y2": 182
      },
      {
        "id": "w_l2_8",
        "x1": 74,
        "y1": 218,
        "x2": 74,
        "y2": 322
      },
      {
        "id": "w_r1_8",
        "x1": 316,
        "y1": 70,
        "x2": 316,
        "y2": 178
      },
      {
        "id": "w_r2_8",
        "x1": 316,
        "y1": 214,
        "x2": 316,
        "y2": 322
      },
      {
        "id": "iw1_8",
        "x1": 160,
        "y1": 161,
        "x2": 230,
        "y2": 161
      },
      {
        "id": "iw2_8",
        "x1": 230,
        "y1": 161,
        "x2": 230,
        "y2": 231
      },
      {
        "id": "iw3_8",
        "x1": 160,
        "y1": 231,
        "x2": 230,
        "y2": 231
      }
    ],
    "arrows": [
      {
        "id": "arr_8_1",
        "type": "straight",
        "startX": 212,
        "startY": 200,
        "endX": 188,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_8_2",
        "type": "straight",
        "startX": 244,
        "startY": 200,
        "endX": 268,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_8_3",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_8_4",
        "type": "straight",
        "startX": 328,
        "startY": 280,
        "endX": 328,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_8_5",
        "type": "straight",
        "startX": 200,
        "startY": 156,
        "endX": 200,
        "endY": 132,
        "dir": "up"
      },
      {
        "id": "arr_8_6",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_8_7",
        "type": "straight",
        "startX": 298,
        "startY": 328,
        "endX": 322,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_8_8",
        "type": "straight",
        "startX": 328,
        "startY": 78,
        "endX": 328,
        "endY": 102,
        "dir": "down"
      },
      {
        "id": "arr_8_9",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_8_10",
        "type": "straight",
        "startX": 328,
        "startY": 208,
        "endX": 328,
        "endY": 232,
        "dir": "down"
      },
      {
        "id": "arr_8_11",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_8_12",
        "type": "straight",
        "startX": 328,
        "startY": 132,
        "endX": 328,
        "endY": 156,
        "dir": "down"
      },
      {
        "id": "arr_8_13",
        "type": "straight",
        "startX": 200,
        "startY": 244,
        "endX": 200,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_8_14",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 9,
    "name": "Challenge EASY 9",
    "walls": [
      {
        "id": "w_t1_9",
        "x1": 79,
        "y1": 83,
        "x2": 179,
        "y2": 83
      },
      {
        "id": "w_t2_9",
        "x1": 215,
        "y1": 83,
        "x2": 323,
        "y2": 83
      },
      {
        "id": "w_b1_9",
        "x1": 79,
        "y1": 329,
        "x2": 193,
        "y2": 329
      },
      {
        "id": "w_b2_9",
        "x1": 229,
        "y1": 329,
        "x2": 323,
        "y2": 329
      },
      {
        "id": "w_l1_9",
        "x1": 79,
        "y1": 83,
        "x2": 79,
        "y2": 193
      },
      {
        "id": "w_l2_9",
        "x1": 79,
        "y1": 229,
        "x2": 79,
        "y2": 329
      },
      {
        "id": "w_r1_9",
        "x1": 323,
        "y1": 83,
        "x2": 323,
        "y2": 199
      },
      {
        "id": "w_r2_9",
        "x1": 323,
        "y1": 235,
        "x2": 323,
        "y2": 329
      },
      {
        "id": "iw1_9",
        "x1": 166,
        "y1": 171,
        "x2": 236,
        "y2": 171
      },
      {
        "id": "iw2_9",
        "x1": 236,
        "y1": 171,
        "x2": 236,
        "y2": 241
      },
      {
        "id": "iw3_9",
        "x1": 166,
        "y1": 241,
        "x2": 236,
        "y2": 241
      }
    ],
    "arrows": [
      {
        "id": "arr_9_1",
        "type": "straight",
        "startX": 84,
        "startY": 220,
        "endX": 60,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_9_2",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_9_3",
        "type": "straight",
        "startX": 200,
        "startY": 102,
        "endX": 200,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_9_4",
        "type": "straight",
        "startX": 96,
        "startY": 72,
        "endX": 120,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_9_5",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 316
          },
          {
            "x": 220,
            "y": 316
          },
          {
            "x": 220,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_9_6",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_9_7",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_9_8",
        "type": "straight",
        "startX": 298,
        "startY": 220,
        "endX": 322,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_9_9",
        "type": "straight",
        "startX": 150,
        "startY": 72,
        "endX": 174,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_9_10",
        "type": "straight",
        "startX": 298,
        "startY": 72,
        "endX": 322,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_9_11",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_9_12",
        "type": "straight",
        "startX": 244,
        "startY": 72,
        "endX": 268,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_9_13",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 156
          },
          {
            "x": 200,
            "y": 156
          },
          {
            "x": 200,
            "y": 132
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_9_14",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_9_15",
        "type": "straight",
        "startX": 244,
        "startY": 220,
        "endX": 268,
        "endY": 220,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  },
  {
    "id": 10,
    "name": "Challenge EASY 10",
    "walls": [
      {
        "id": "w_t1_10",
        "x1": 84,
        "y1": 76,
        "x2": 182,
        "y2": 76
      },
      {
        "id": "w_t2_10",
        "x1": 218,
        "y1": 76,
        "x2": 329,
        "y2": 76
      },
      {
        "id": "w_b1_10",
        "x1": 84,
        "y1": 316,
        "x2": 177,
        "y2": 316
      },
      {
        "id": "w_b2_10",
        "x1": 213,
        "y1": 316,
        "x2": 329,
        "y2": 316
      },
      {
        "id": "w_l1_10",
        "x1": 84,
        "y1": 76,
        "x2": 84,
        "y2": 185
      },
      {
        "id": "w_l2_10",
        "x1": 84,
        "y1": 221,
        "x2": 84,
        "y2": 316
      },
      {
        "id": "w_r1_10",
        "x1": 329,
        "y1": 76,
        "x2": 329,
        "y2": 175
      },
      {
        "id": "w_r2_10",
        "x1": 329,
        "y1": 211,
        "x2": 329,
        "y2": 316
      },
      {
        "id": "iw1_10",
        "x1": 171,
        "y1": 161,
        "x2": 241,
        "y2": 161
      },
      {
        "id": "iw2_10",
        "x1": 241,
        "y1": 161,
        "x2": 241,
        "y2": 231
      },
      {
        "id": "iw3_10",
        "x1": 171,
        "y1": 231,
        "x2": 241,
        "y2": 231
      }
    ],
    "arrows": [
      {
        "id": "arr_10_1",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 304
          },
          {
            "x": 72,
            "y": 304
          },
          {
            "x": 72,
            "y": 280
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_10_2",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_10_3",
        "type": "straight",
        "startX": 72,
        "startY": 232,
        "endX": 72,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_10_4",
        "type": "straight",
        "startX": 156,
        "startY": 200,
        "endX": 132,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_10_5",
        "type": "straight",
        "startX": 96,
        "startY": 328,
        "endX": 120,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_10_6",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_10_7",
        "type": "straight",
        "startX": 208,
        "startY": 328,
        "endX": 232,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_10_8",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 280
          },
          {
            "x": 200,
            "y": 280
          },
          {
            "x": 200,
            "y": 304
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_10_9",
        "type": "straight",
        "startX": 102,
        "startY": 72,
        "endX": 78,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_10_10",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_10_11",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_10_12",
        "type": "straight",
        "startX": 262,
        "startY": 200,
        "endX": 286,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_10_13",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_10_14",
        "type": "straight",
        "startX": 150,
        "startY": 328,
        "endX": 174,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_10_15",
        "type": "straight",
        "startX": 262,
        "startY": 328,
        "endX": 286,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_10_16",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 156
          },
          {
            "x": 72,
            "y": 156
          },
          {
            "x": 72,
            "y": 132
          }
        ],
        "dir": "up"
      }
    ],
    "rotatableGates": [],
    "lives": 3
  }
],
  medium: [
  {
    "id": 1,
    "name": "Challenge MEDIUM 1",
    "walls": [
      {
        "id": "w_t1_1",
        "x1": 79,
        "y1": 84,
        "x2": 175,
        "y2": 84
      },
      {
        "id": "bg_t_1",
        "x1": 175,
        "y1": 84,
        "x2": 211,
        "y2": 84,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_1",
        "x1": 211,
        "y1": 84,
        "x2": 322,
        "y2": 84
      },
      {
        "id": "w_b1_1",
        "x1": 79,
        "y1": 335,
        "x2": 179,
        "y2": 335
      },
      {
        "id": "w_b2_1",
        "x1": 215,
        "y1": 335,
        "x2": 322,
        "y2": 335
      },
      {
        "id": "w_l1_1",
        "x1": 79,
        "y1": 84,
        "x2": 79,
        "y2": 183
      },
      {
        "id": "w_l2_1",
        "x1": 79,
        "y1": 219,
        "x2": 79,
        "y2": 335
      },
      {
        "id": "w_r1_1",
        "x1": 322,
        "y1": 84,
        "x2": 322,
        "y2": 197
      },
      {
        "id": "w_r2_1",
        "x1": 322,
        "y1": 233,
        "x2": 322,
        "y2": 335
      },
      {
        "id": "iw1_1",
        "x1": 155,
        "y1": 164,
        "x2": 245,
        "y2": 164
      },
      {
        "id": "iw2_1",
        "x1": 245,
        "y1": 164,
        "x2": 245,
        "y2": 254
      },
      {
        "id": "iw3_1",
        "x1": 155,
        "y1": 254,
        "x2": 245,
        "y2": 254
      }
    ],
    "arrows": [
      {
        "id": "arr_1_1",
        "type": "straight",
        "startX": 193,
        "startY": 129,
        "endX": 193,
        "endY": 102,
        "dir": "up"
      },
      {
        "id": "arr_1_2",
        "type": "straight",
        "startX": 232,
        "startY": 72,
        "endX": 208,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_1_3",
        "type": "straight",
        "startX": 120,
        "startY": 72,
        "endX": 96,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_1_4",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_1_5",
        "type": "straight",
        "startX": 298,
        "startY": 220,
        "endX": 322,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_1_6",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_1_7",
        "type": "straight",
        "startX": 244,
        "startY": 72,
        "endX": 268,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_1_8",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_1_9",
        "type": "straight",
        "startX": 156,
        "startY": 200,
        "endX": 132,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_1_10",
        "type": "straight",
        "startX": 328,
        "startY": 102,
        "endX": 328,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_1_11",
        "type": "straight",
        "startX": 192,
        "startY": 72,
        "endX": 168,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_1_12",
        "type": "straight",
        "startX": 212,
        "startY": 200,
        "endX": 188,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 2,
    "name": "Challenge MEDIUM 2",
    "walls": [
      {
        "id": "w_t1_2",
        "x1": 65,
        "y1": 77,
        "x2": 170,
        "y2": 77
      },
      {
        "id": "bg_t_2",
        "x1": 170,
        "y1": 77,
        "x2": 206,
        "y2": 77,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_2",
        "x1": 206,
        "y1": 77,
        "x2": 328,
        "y2": 77
      },
      {
        "id": "w_b1_2",
        "x1": 65,
        "y1": 322,
        "x2": 179,
        "y2": 322
      },
      {
        "id": "w_b2_2",
        "x1": 215,
        "y1": 322,
        "x2": 328,
        "y2": 322
      },
      {
        "id": "w_l1_2",
        "x1": 65,
        "y1": 77,
        "x2": 65,
        "y2": 175
      },
      {
        "id": "w_l2_2",
        "x1": 65,
        "y1": 211,
        "x2": 65,
        "y2": 322
      },
      {
        "id": "w_r1_2",
        "x1": 328,
        "y1": 77,
        "x2": 328,
        "y2": 173
      },
      {
        "id": "w_r2_2",
        "x1": 328,
        "y1": 209,
        "x2": 328,
        "y2": 322
      },
      {
        "id": "iw1_2",
        "x1": 105,
        "y1": 169,
        "x2": 288,
        "y2": 169
      },
      {
        "id": "iw2_2",
        "x1": 196,
        "y1": 169,
        "x2": 196,
        "y2": 282
      }
    ],
    "arrows": [
      {
        "id": "arr_2_1",
        "type": "straight",
        "startX": 188,
        "startY": 122,
        "endX": 188,
        "endY": 95,
        "dir": "up"
      },
      {
        "id": "arr_2_2",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_2_3",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_2_4",
        "type": "straight",
        "startX": 316,
        "startY": 180,
        "endX": 340,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_2_5",
        "type": "straight",
        "startX": 192,
        "startY": 200,
        "endX": 168,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_2_6",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_2_7",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_2_8",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_2_9",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 3,
    "name": "Challenge MEDIUM 3",
    "walls": [
      {
        "id": "w_t1_3",
        "x1": 70,
        "y1": 70,
        "x2": 174,
        "y2": 70
      },
      {
        "id": "w_t2_3",
        "x1": 210,
        "y1": 70,
        "x2": 335,
        "y2": 70
      },
      {
        "id": "w_b1_3",
        "x1": 70,
        "y1": 329,
        "x2": 189,
        "y2": 329
      },
      {
        "id": "w_b2_3",
        "x1": 225,
        "y1": 329,
        "x2": 335,
        "y2": 329
      },
      {
        "id": "w_l1_3",
        "x1": 70,
        "y1": 70,
        "x2": 70,
        "y2": 176
      },
      {
        "id": "w_l2_3",
        "x1": 70,
        "y1": 212,
        "x2": 70,
        "y2": 329
      },
      {
        "id": "w_r1_3",
        "x1": 335,
        "y1": 70,
        "x2": 335,
        "y2": 184
      },
      {
        "id": "bg_r_3",
        "x1": 335,
        "y1": 184,
        "x2": 335,
        "y2": 220,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_3",
        "x1": 335,
        "y1": 220,
        "x2": 335,
        "y2": 329
      },
      {
        "id": "iw1_3",
        "x1": 105,
        "y1": 154,
        "x2": 300,
        "y2": 154
      },
      {
        "id": "iw2_3",
        "x1": 105,
        "y1": 244,
        "x2": 300,
        "y2": 244
      }
    ],
    "arrows": [
      {
        "id": "arr_3_1",
        "type": "straight",
        "startX": 290,
        "startY": 202,
        "endX": 317,
        "endY": 202,
        "dir": "right"
      },
      {
        "id": "arr_3_2",
        "type": "straight",
        "startX": 200,
        "startY": 262,
        "endX": 200,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_3_3",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_3_4",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 102
          },
          {
            "x": 200,
            "y": 102
          },
          {
            "x": 200,
            "y": 78
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_3_5",
        "type": "bent",
        "points": [
          {
            "x": 204,
            "y": 316
          },
          {
            "x": 220,
            "y": 316
          },
          {
            "x": 220,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_3_6",
        "type": "straight",
        "startX": 268,
        "startY": 200,
        "endX": 244,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_3_7",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_3_8",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_3_9",
        "type": "straight",
        "startX": 180,
        "startY": 84,
        "endX": 180,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_3_10",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_3_11",
        "type": "straight",
        "startX": 212,
        "startY": 200,
        "endX": 188,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 4,
    "name": "Challenge MEDIUM 4",
    "walls": [
      {
        "id": "w_t1_4",
        "x1": 75,
        "y1": 83,
        "x2": 169,
        "y2": 83
      },
      {
        "id": "w_t2_4",
        "x1": 205,
        "y1": 83,
        "x2": 322,
        "y2": 83
      },
      {
        "id": "w_b1_4",
        "x1": 75,
        "y1": 316,
        "x2": 190,
        "y2": 316
      },
      {
        "id": "w_b2_4",
        "x1": 226,
        "y1": 316,
        "x2": 322,
        "y2": 316
      },
      {
        "id": "w_l1_4",
        "x1": 75,
        "y1": 83,
        "x2": 75,
        "y2": 177
      },
      {
        "id": "w_l2_4",
        "x1": 75,
        "y1": 213,
        "x2": 75,
        "y2": 316
      },
      {
        "id": "w_r1_4",
        "x1": 322,
        "y1": 83,
        "x2": 322,
        "y2": 170
      },
      {
        "id": "bg_r_4",
        "x1": 322,
        "y1": 170,
        "x2": 322,
        "y2": 206,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_4",
        "x1": 322,
        "y1": 206,
        "x2": 322,
        "y2": 316
      },
      {
        "id": "iw1_4",
        "x1": 120,
        "y1": 199,
        "x2": 173,
        "y2": 199
      },
      {
        "id": "iw2_4",
        "x1": 223,
        "y1": 199,
        "x2": 277,
        "y2": 199
      },
      {
        "id": "iw3_4",
        "x1": 198,
        "y1": 128,
        "x2": 198,
        "y2": 174
      },
      {
        "id": "iw4_4",
        "x1": 198,
        "y1": 224,
        "x2": 198,
        "y2": 271
      }
    ],
    "arrows": [
      {
        "id": "arr_4_1",
        "type": "straight",
        "startX": 277,
        "startY": 188,
        "endX": 304,
        "endY": 188,
        "dir": "right"
      },
      {
        "id": "arr_4_2",
        "type": "straight",
        "startX": 180,
        "startY": 212,
        "endX": 180,
        "endY": 188,
        "dir": "up"
      },
      {
        "id": "arr_4_3",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_4_4",
        "type": "straight",
        "startX": 180,
        "startY": 84,
        "endX": 180,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_4_5",
        "type": "straight",
        "startX": 244,
        "startY": 328,
        "endX": 268,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_4_6",
        "type": "straight",
        "startX": 180,
        "startY": 138,
        "endX": 180,
        "endY": 114,
        "dir": "up"
      },
      {
        "id": "arr_4_7",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_4_8",
        "type": "straight",
        "startX": 78,
        "startY": 72,
        "endX": 102,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_4_9",
        "type": "straight",
        "startX": 102,
        "startY": 328,
        "endX": 78,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_4_10",
        "type": "straight",
        "startX": 132,
        "startY": 328,
        "endX": 156,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_4_11",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_4_12",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_4_13",
        "type": "straight",
        "startX": 132,
        "startY": 72,
        "endX": 156,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_4_14",
        "type": "straight",
        "startX": 226,
        "startY": 72,
        "endX": 250,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_4_15",
        "type": "straight",
        "startX": 220,
        "startY": 298,
        "endX": 220,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_4_16",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 5,
    "name": "Challenge MEDIUM 5",
    "walls": [
      {
        "id": "w_t1_5",
        "x1": 80,
        "y1": 76,
        "x2": 174,
        "y2": 76
      },
      {
        "id": "w_t2_5",
        "x1": 210,
        "y1": 76,
        "x2": 328,
        "y2": 76
      },
      {
        "id": "w_b1_5",
        "x1": 80,
        "y1": 324,
        "x2": 174,
        "y2": 324
      },
      {
        "id": "w_b2_5",
        "x1": 210,
        "y1": 324,
        "x2": 328,
        "y2": 324
      },
      {
        "id": "w_l1_5",
        "x1": 80,
        "y1": 76,
        "x2": 80,
        "y2": 180
      },
      {
        "id": "w_l2_5",
        "x1": 80,
        "y1": 216,
        "x2": 80,
        "y2": 324
      },
      {
        "id": "w_r1_5",
        "x1": 328,
        "y1": 76,
        "x2": 328,
        "y2": 182
      },
      {
        "id": "bg_r_5",
        "x1": 328,
        "y1": 182,
        "x2": 328,
        "y2": 218,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_5",
        "x1": 328,
        "y1": 218,
        "x2": 328,
        "y2": 324
      },
      {
        "id": "iw1_5",
        "x1": 110,
        "y1": 131,
        "x2": 263,
        "y2": 131
      },
      {
        "id": "iw2_5",
        "x1": 145,
        "y1": 269,
        "x2": 298,
        "y2": 269
      }
    ],
    "arrows": [
      {
        "id": "arr_5_1",
        "type": "straight",
        "startX": 283,
        "startY": 200,
        "endX": 310,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_5_2",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 316
          },
          {
            "x": 200,
            "y": 316
          },
          {
            "x": 200,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_5_3",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_5_4",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_5_5",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_5_6",
        "type": "straight",
        "startX": 232,
        "startY": 200,
        "endX": 208,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_5_7",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 84
          },
          {
            "x": 200,
            "y": 84
          },
          {
            "x": 200,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_5_8",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_5_9",
        "type": "straight",
        "startX": 180,
        "startY": 84,
        "endX": 180,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_5_10",
        "type": "straight",
        "startX": 156,
        "startY": 200,
        "endX": 132,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_5_11",
        "type": "straight",
        "startX": 72,
        "startY": 316,
        "endX": 72,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_5_12",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 6,
    "name": "Challenge MEDIUM 6",
    "walls": [
      {
        "id": "w_t1_6",
        "x1": 66,
        "y1": 69,
        "x2": 194,
        "y2": 69
      },
      {
        "id": "bg_t_6",
        "x1": 194,
        "y1": 69,
        "x2": 230,
        "y2": 69,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_6",
        "x1": 230,
        "y1": 69,
        "x2": 335,
        "y2": 69
      },
      {
        "id": "w_b1_6",
        "x1": 66,
        "y1": 331,
        "x2": 174,
        "y2": 331
      },
      {
        "id": "w_b2_6",
        "x1": 210,
        "y1": 331,
        "x2": 335,
        "y2": 331
      },
      {
        "id": "w_l1_6",
        "x1": 66,
        "y1": 69,
        "x2": 66,
        "y2": 181
      },
      {
        "id": "w_l2_6",
        "x1": 66,
        "y1": 217,
        "x2": 66,
        "y2": 331
      },
      {
        "id": "w_r1_6",
        "x1": 335,
        "y1": 69,
        "x2": 335,
        "y2": 194
      },
      {
        "id": "w_r2_6",
        "x1": 335,
        "y1": 230,
        "x2": 335,
        "y2": 331
      },
      {
        "id": "iw1_6",
        "x1": 106,
        "y1": 119,
        "x2": 156,
        "y2": 119
      },
      {
        "id": "iw2_6",
        "x1": 245,
        "y1": 281,
        "x2": 295,
        "y2": 281
      }
    ],
    "arrows": [
      {
        "id": "arr_6_1",
        "type": "straight",
        "startX": 212,
        "startY": 114,
        "endX": 212,
        "endY": 87,
        "dir": "up"
      },
      {
        "id": "arr_6_2",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_6_3",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 226
          },
          {
            "x": 200,
            "y": 226
          },
          {
            "x": 200,
            "y": 250
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_6_4",
        "type": "straight",
        "startX": 192,
        "startY": 200,
        "endX": 168,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_6_5",
        "type": "straight",
        "startX": 200,
        "startY": 114,
        "endX": 200,
        "endY": 138,
        "dir": "down"
      },
      {
        "id": "arr_6_6",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_6_7",
        "type": "straight",
        "startX": 200,
        "startY": 188,
        "endX": 200,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_6_8",
        "type": "straight",
        "startX": 280,
        "startY": 220,
        "endX": 304,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_6_9",
        "type": "straight",
        "startX": 286,
        "startY": 200,
        "endX": 262,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_6_10",
        "type": "straight",
        "startX": 132,
        "startY": 220,
        "endX": 156,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_6_11",
        "type": "straight",
        "startX": 78,
        "startY": 220,
        "endX": 102,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_6_12",
        "type": "straight",
        "startX": 340,
        "startY": 200,
        "endX": 316,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_6_13",
        "type": "straight",
        "startX": 208,
        "startY": 220,
        "endX": 232,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_6_14",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 7,
    "name": "Challenge MEDIUM 7",
    "walls": [
      {
        "id": "w_t1_7",
        "x1": 71,
        "y1": 82,
        "x2": 189,
        "y2": 82
      },
      {
        "id": "bg_t_7",
        "x1": 189,
        "y1": 82,
        "x2": 225,
        "y2": 82,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_7",
        "x1": 225,
        "y1": 82,
        "x2": 322,
        "y2": 82
      },
      {
        "id": "w_b1_7",
        "x1": 71,
        "y1": 318,
        "x2": 175,
        "y2": 318
      },
      {
        "id": "w_b2_7",
        "x1": 211,
        "y1": 318,
        "x2": 322,
        "y2": 318
      },
      {
        "id": "w_l1_7",
        "x1": 71,
        "y1": 82,
        "x2": 71,
        "y2": 182
      },
      {
        "id": "w_l2_7",
        "x1": 71,
        "y1": 218,
        "x2": 71,
        "y2": 318
      },
      {
        "id": "w_r1_7",
        "x1": 322,
        "y1": 82,
        "x2": 322,
        "y2": 179
      },
      {
        "id": "w_r2_7",
        "x1": 322,
        "y1": 215,
        "x2": 322,
        "y2": 318
      },
      {
        "id": "iw1_7",
        "x1": 111,
        "y1": 170,
        "x2": 282,
        "y2": 170
      },
      {
        "id": "iw2_7",
        "x1": 196,
        "y1": 170,
        "x2": 196,
        "y2": 278
      }
    ],
    "arrows": [
      {
        "id": "arr_7_1",
        "type": "straight",
        "startX": 207,
        "startY": 127,
        "endX": 207,
        "endY": 100,
        "dir": "up"
      },
      {
        "id": "arr_7_2",
        "type": "straight",
        "startX": 78,
        "startY": 328,
        "endX": 102,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_7_3",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_7_4",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_7_5",
        "type": "straight",
        "startX": 156,
        "startY": 72,
        "endX": 132,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_7_6",
        "type": "straight",
        "startX": 208,
        "startY": 200,
        "endX": 232,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_7_7",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_7_8",
        "type": "straight",
        "startX": 188,
        "startY": 328,
        "endX": 212,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_7_9",
        "type": "straight",
        "startX": 188,
        "startY": 72,
        "endX": 212,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_7_10",
        "type": "straight",
        "startX": 156,
        "startY": 200,
        "endX": 132,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_7_11",
        "type": "straight",
        "startX": 244,
        "startY": 72,
        "endX": 268,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_7_12",
        "type": "straight",
        "startX": 280,
        "startY": 200,
        "endX": 304,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_7_13",
        "type": "straight",
        "startX": 226,
        "startY": 328,
        "endX": 250,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_7_14",
        "type": "straight",
        "startX": 200,
        "startY": 280,
        "endX": 200,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_7_15",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_7_16",
        "type": "straight",
        "startX": 102,
        "startY": 72,
        "endX": 78,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_7_17",
        "type": "straight",
        "startX": 132,
        "startY": 328,
        "endX": 156,
        "endY": 328,
        "dir": "right"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 8,
    "name": "Challenge MEDIUM 8",
    "walls": [
      {
        "id": "w_t1_8",
        "x1": 76,
        "y1": 75,
        "x2": 193,
        "y2": 75
      },
      {
        "id": "bg_t_8",
        "x1": 193,
        "y1": 75,
        "x2": 229,
        "y2": 75,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_8",
        "x1": 229,
        "y1": 75,
        "x2": 328,
        "y2": 75
      },
      {
        "id": "w_b1_8",
        "x1": 76,
        "y1": 325,
        "x2": 185,
        "y2": 325
      },
      {
        "id": "w_b2_8",
        "x1": 221,
        "y1": 325,
        "x2": 328,
        "y2": 325
      },
      {
        "id": "w_l1_8",
        "x1": 76,
        "y1": 75,
        "x2": 76,
        "y2": 184
      },
      {
        "id": "w_l2_8",
        "x1": 76,
        "y1": 220,
        "x2": 76,
        "y2": 325
      },
      {
        "id": "w_r1_8",
        "x1": 328,
        "y1": 75,
        "x2": 328,
        "y2": 191
      },
      {
        "id": "w_r2_8",
        "x1": 328,
        "y1": 227,
        "x2": 328,
        "y2": 325
      },
      {
        "id": "iw1_8",
        "x1": 167,
        "y1": 165,
        "x2": 237,
        "y2": 165
      },
      {
        "id": "iw2_8",
        "x1": 237,
        "y1": 165,
        "x2": 237,
        "y2": 235
      },
      {
        "id": "iw3_8",
        "x1": 167,
        "y1": 235,
        "x2": 237,
        "y2": 235
      }
    ],
    "arrows": [
      {
        "id": "arr_8_1",
        "type": "straight",
        "startX": 211,
        "startY": 120,
        "endX": 211,
        "endY": 93,
        "dir": "up"
      },
      {
        "id": "arr_8_2",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_8_3",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_8_4",
        "type": "straight",
        "startX": 200,
        "startY": 244,
        "endX": 200,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_8_5",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_8_6",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_8_7",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_8_8",
        "type": "straight",
        "startX": 316,
        "startY": 220,
        "endX": 340,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_8_9",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_8_10",
        "type": "straight",
        "startX": 232,
        "startY": 200,
        "endX": 208,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 9,
    "name": "Challenge MEDIUM 9",
    "walls": [
      {
        "id": "w_t1_9",
        "x1": 81,
        "y1": 68,
        "x2": 198,
        "y2": 68
      },
      {
        "id": "w_t2_9",
        "x1": 234,
        "y1": 68,
        "x2": 335,
        "y2": 68
      },
      {
        "id": "w_b1_9",
        "x1": 81,
        "y1": 332,
        "x2": 195,
        "y2": 332
      },
      {
        "id": "w_b2_9",
        "x1": 231,
        "y1": 332,
        "x2": 335,
        "y2": 332
      },
      {
        "id": "w_l1_9",
        "x1": 81,
        "y1": 68,
        "x2": 81,
        "y2": 185
      },
      {
        "id": "w_l2_9",
        "x1": 81,
        "y1": 221,
        "x2": 81,
        "y2": 332
      },
      {
        "id": "w_r1_9",
        "x1": 335,
        "y1": 68,
        "x2": 335,
        "y2": 176
      },
      {
        "id": "bg_r_9",
        "x1": 335,
        "y1": 176,
        "x2": 335,
        "y2": 212,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_9",
        "x1": 335,
        "y1": 212,
        "x2": 335,
        "y2": 332
      },
      {
        "id": "iw1_9",
        "x1": 163,
        "y1": 103,
        "x2": 163,
        "y2": 297
      },
      {
        "id": "iw2_9",
        "x1": 253,
        "y1": 103,
        "x2": 253,
        "y2": 297
      }
    ],
    "arrows": [
      {
        "id": "arr_9_1",
        "type": "straight",
        "startX": 290,
        "startY": 194,
        "endX": 317,
        "endY": 194,
        "dir": "right"
      },
      {
        "id": "arr_9_2",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_9_3",
        "type": "straight",
        "startX": 220,
        "startY": 60,
        "endX": 220,
        "endY": 84,
        "dir": "down"
      },
      {
        "id": "arr_9_4",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_9_5",
        "type": "straight",
        "startX": 220,
        "startY": 244,
        "endX": 220,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_9_6",
        "type": "straight",
        "startX": 220,
        "startY": 168,
        "endX": 220,
        "endY": 192,
        "dir": "down"
      },
      {
        "id": "arr_9_7",
        "type": "straight",
        "startX": 220,
        "startY": 298,
        "endX": 220,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_9_8",
        "type": "straight",
        "startX": 220,
        "startY": 114,
        "endX": 220,
        "endY": 138,
        "dir": "down"
      },
      {
        "id": "arr_9_9",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_9_10",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_9_11",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  },
  {
    "id": 10,
    "name": "Challenge MEDIUM 10",
    "walls": [
      {
        "id": "w_t1_10",
        "x1": 67,
        "y1": 81,
        "x2": 182,
        "y2": 81
      },
      {
        "id": "w_t2_10",
        "x1": 218,
        "y1": 81,
        "x2": 322,
        "y2": 81
      },
      {
        "id": "w_b1_10",
        "x1": 67,
        "y1": 319,
        "x2": 186,
        "y2": 319
      },
      {
        "id": "w_b2_10",
        "x1": 222,
        "y1": 319,
        "x2": 322,
        "y2": 319
      },
      {
        "id": "w_l1_10",
        "x1": 67,
        "y1": 81,
        "x2": 67,
        "y2": 186
      },
      {
        "id": "w_l2_10",
        "x1": 67,
        "y1": 222,
        "x2": 67,
        "y2": 319
      },
      {
        "id": "w_r1_10",
        "x1": 322,
        "y1": 81,
        "x2": 322,
        "y2": 188
      },
      {
        "id": "bg_r_10",
        "x1": 322,
        "y1": 188,
        "x2": 322,
        "y2": 224,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_10",
        "x1": 322,
        "y1": 224,
        "x2": 322,
        "y2": 319
      },
      {
        "id": "iw1_10",
        "x1": 149,
        "y1": 155,
        "x2": 239,
        "y2": 155
      },
      {
        "id": "iw2_10",
        "x1": 239,
        "y1": 155,
        "x2": 239,
        "y2": 245
      },
      {
        "id": "iw3_10",
        "x1": 149,
        "y1": 245,
        "x2": 239,
        "y2": 245
      }
    ],
    "arrows": [
      {
        "id": "arr_10_1",
        "type": "straight",
        "startX": 277,
        "startY": 206,
        "endX": 304,
        "endY": 206,
        "dir": "right"
      },
      {
        "id": "arr_10_2",
        "type": "straight",
        "startX": 200,
        "startY": 138,
        "endX": 200,
        "endY": 114,
        "dir": "up"
      },
      {
        "id": "arr_10_3",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_10_4",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_10_5",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_10_6",
        "type": "straight",
        "startX": 232,
        "startY": 200,
        "endX": 208,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_10_7",
        "type": "straight",
        "startX": 84,
        "startY": 328,
        "endX": 60,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_10_8",
        "type": "straight",
        "startX": 192,
        "startY": 200,
        "endX": 168,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_10_9",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_10_10",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_10_11",
        "type": "straight",
        "startX": 200,
        "startY": 262,
        "endX": 200,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_10_12",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_10_13",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      }
    ],
    "rotatableGates": [],
    "lives": 2
  }
],
  hard: [
  {
    "id": 1,
    "name": "Challenge HARD 1",
    "walls": [
      {
        "id": "w_t1_1",
        "x1": 84,
        "y1": 73,
        "x2": 178,
        "y2": 73
      },
      {
        "id": "w_t2_1",
        "x1": 214,
        "y1": 73,
        "x2": 327,
        "y2": 73
      },
      {
        "id": "w_b1_1",
        "x1": 84,
        "y1": 321,
        "x2": 174,
        "y2": 321
      },
      {
        "id": "w_b2_1",
        "x1": 210,
        "y1": 321,
        "x2": 327,
        "y2": 321
      },
      {
        "id": "w_l1_1",
        "x1": 84,
        "y1": 73,
        "x2": 84,
        "y2": 167
      },
      {
        "id": "w_l2_1",
        "x1": 84,
        "y1": 203,
        "x2": 84,
        "y2": 321
      },
      {
        "id": "w_r1_1",
        "x1": 327,
        "y1": 73,
        "x2": 327,
        "y2": 177
      },
      {
        "id": "bg_r_1",
        "x1": 327,
        "y1": 177,
        "x2": 327,
        "y2": 213,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_1",
        "x1": 327,
        "y1": 213,
        "x2": 327,
        "y2": 321
      },
      {
        "id": "iw1_1",
        "x1": 129,
        "y1": 197,
        "x2": 180,
        "y2": 197
      },
      {
        "id": "iw2_1",
        "x1": 230,
        "y1": 197,
        "x2": 282,
        "y2": 197
      },
      {
        "id": "iw3_1",
        "x1": 205,
        "y1": 118,
        "x2": 205,
        "y2": 172
      },
      {
        "id": "iw4_1",
        "x1": 205,
        "y1": 222,
        "x2": 205,
        "y2": 276
      },
      {
        "id": "rot_block_1",
        "x1": 213,
        "y1": 167,
        "x2": 253,
        "y2": 167
      }
    ],
    "arrows": [
      {
        "id": "arr_1_1",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 262
          },
          {
            "x": 72,
            "y": 262
          },
          {
            "x": 72,
            "y": 286
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_1_2",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 120
          },
          {
            "x": 200,
            "y": 120
          },
          {
            "x": 200,
            "y": 96
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_1_3",
        "type": "straight",
        "startX": 72,
        "startY": 156,
        "endX": 72,
        "endY": 132,
        "dir": "up"
      },
      {
        "id": "arr_1_4",
        "type": "straight",
        "startX": 200,
        "startY": 262,
        "endX": 200,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_1_5",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_1_6",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_1_7",
        "type": "straight",
        "startX": 156,
        "startY": 180,
        "endX": 132,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_1_8",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 208
          },
          {
            "x": 72,
            "y": 208
          },
          {
            "x": 72,
            "y": 232
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_1_9",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_1_10",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_1_11",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 316
          },
          {
            "x": 200,
            "y": 316
          },
          {
            "x": 200,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_1_12",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_1_13",
        "type": "straight",
        "startX": 212,
        "startY": 180,
        "endX": 188,
        "endY": 180,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_1",
        "x": 233,
        "y": 195,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 2,
    "name": "Challenge HARD 2",
    "walls": [
      {
        "id": "w_t1_2",
        "x1": 70,
        "y1": 66,
        "x2": 174,
        "y2": 66
      },
      {
        "id": "bg_t_2",
        "x1": 174,
        "y1": 66,
        "x2": 210,
        "y2": 66,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_2",
        "x1": 210,
        "y1": 66,
        "x2": 334,
        "y2": 66
      },
      {
        "id": "w_b1_2",
        "x1": 70,
        "y1": 328,
        "x2": 175,
        "y2": 328
      },
      {
        "id": "w_b2_2",
        "x1": 211,
        "y1": 328,
        "x2": 334,
        "y2": 328
      },
      {
        "id": "w_l1_2",
        "x1": 70,
        "y1": 66,
        "x2": 70,
        "y2": 168
      },
      {
        "id": "w_l2_2",
        "x1": 70,
        "y1": 204,
        "x2": 70,
        "y2": 328
      },
      {
        "id": "w_r1_2",
        "x1": 334,
        "y1": 66,
        "x2": 334,
        "y2": 189
      },
      {
        "id": "w_r2_2",
        "x1": 334,
        "y1": 225,
        "x2": 334,
        "y2": 328
      },
      {
        "id": "iw1_2",
        "x1": 100,
        "y1": 121,
        "x2": 269,
        "y2": 121
      },
      {
        "id": "iw2_2",
        "x1": 135,
        "y1": 273,
        "x2": 304,
        "y2": 273
      },
      {
        "id": "rot_block_2",
        "x1": 210,
        "y1": 179,
        "x2": 250,
        "y2": 179
      }
    ],
    "arrows": [
      {
        "id": "arr_2_1",
        "type": "straight",
        "startX": 230,
        "startY": 252,
        "endX": 230,
        "endY": 225,
        "dir": "up"
      },
      {
        "id": "arr_2_2",
        "type": "straight",
        "startX": 192,
        "startY": 111,
        "endX": 192,
        "endY": 84,
        "dir": "up"
      },
      {
        "id": "arr_2_3",
        "type": "straight",
        "startX": 168,
        "startY": 220,
        "endX": 192,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_2_4",
        "type": "straight",
        "startX": 238,
        "startY": 232,
        "endX": 238,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_2_5",
        "type": "straight",
        "startX": 114,
        "startY": 200,
        "endX": 138,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_2_6",
        "type": "straight",
        "startX": 244,
        "startY": 200,
        "endX": 268,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_2_7",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_2_8",
        "type": "straight",
        "startX": 316,
        "startY": 220,
        "endX": 340,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_2_9",
        "type": "straight",
        "startX": 298,
        "startY": 200,
        "endX": 322,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_2_10",
        "type": "straight",
        "startX": 192,
        "startY": 180,
        "endX": 168,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_2_11",
        "type": "straight",
        "startX": 200,
        "startY": 280,
        "endX": 200,
        "endY": 304,
        "dir": "down"
      },
      {
        "id": "arr_2_12",
        "type": "straight",
        "startX": 220,
        "startY": 268,
        "endX": 220,
        "endY": 244,
        "dir": "up"
      },
      {
        "id": "arr_2_13",
        "type": "straight",
        "startX": 188,
        "startY": 200,
        "endX": 212,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_2_14",
        "type": "straight",
        "startX": 78,
        "startY": 220,
        "endX": 102,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_2_15",
        "type": "straight",
        "startX": 120,
        "startY": 180,
        "endX": 96,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_2_16",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_2",
        "x": 230,
        "y": 207,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 3,
    "name": "Challenge HARD 3",
    "walls": [
      {
        "id": "w_t1_3",
        "x1": 75,
        "y1": 79,
        "x2": 168,
        "y2": 79
      },
      {
        "id": "bg_t_3",
        "x1": 168,
        "y1": 79,
        "x2": 204,
        "y2": 79,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_3",
        "x1": 204,
        "y1": 79,
        "x2": 320,
        "y2": 79
      },
      {
        "id": "w_b1_3",
        "x1": 75,
        "y1": 335,
        "x2": 174,
        "y2": 335
      },
      {
        "id": "w_b2_3",
        "x1": 210,
        "y1": 335,
        "x2": 320,
        "y2": 335
      },
      {
        "id": "w_l1_3",
        "x1": 75,
        "y1": 79,
        "x2": 75,
        "y2": 179
      },
      {
        "id": "w_l2_3",
        "x1": 75,
        "y1": 215,
        "x2": 75,
        "y2": 335
      },
      {
        "id": "w_r1_3",
        "x1": 320,
        "y1": 79,
        "x2": 320,
        "y2": 184
      },
      {
        "id": "w_r2_3",
        "x1": 320,
        "y1": 220,
        "x2": 320,
        "y2": 335
      },
      {
        "id": "iw1_3",
        "x1": 115,
        "y1": 129,
        "x2": 165,
        "y2": 129
      },
      {
        "id": "iw2_3",
        "x1": 230,
        "y1": 285,
        "x2": 280,
        "y2": 285
      },
      {
        "id": "rot_block_3",
        "x1": 205,
        "y1": 174,
        "x2": 245,
        "y2": 174
      }
    ],
    "arrows": [
      {
        "id": "arr_3_1",
        "type": "straight",
        "startX": 225,
        "startY": 247,
        "endX": 225,
        "endY": 220,
        "dir": "up"
      },
      {
        "id": "arr_3_2",
        "type": "straight",
        "startX": 186,
        "startY": 124,
        "endX": 186,
        "endY": 97,
        "dir": "up"
      },
      {
        "id": "arr_3_3",
        "type": "straight",
        "startX": 304,
        "startY": 220,
        "endX": 280,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_3_4",
        "type": "straight",
        "startX": 174,
        "startY": 200,
        "endX": 150,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_3_5",
        "type": "straight",
        "startX": 304,
        "startY": 200,
        "endX": 280,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_3_6",
        "type": "straight",
        "startX": 96,
        "startY": 220,
        "endX": 120,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_3_7",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_3_8",
        "type": "straight",
        "startX": 238,
        "startY": 268,
        "endX": 238,
        "endY": 244,
        "dir": "up"
      },
      {
        "id": "arr_3_9",
        "type": "straight",
        "startX": 200,
        "startY": 244,
        "endX": 200,
        "endY": 268,
        "dir": "down"
      },
      {
        "id": "arr_3_10",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 168
          },
          {
            "x": 200,
            "y": 168
          },
          {
            "x": 200,
            "y": 192
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_3_11",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_3_12",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_3_13",
        "type": "straight",
        "startX": 168,
        "startY": 220,
        "endX": 192,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_3_14",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_3_15",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_3_16",
        "type": "straight",
        "startX": 220,
        "startY": 322,
        "endX": 220,
        "endY": 298,
        "dir": "up"
      },
      {
        "id": "arr_3_17",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_3",
        "x": 225,
        "y": 202,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 4,
    "name": "Challenge HARD 4",
    "walls": [
      {
        "id": "w_t1_4",
        "x1": 80,
        "y1": 73,
        "x2": 172,
        "y2": 73
      },
      {
        "id": "bg_t_4",
        "x1": 172,
        "y1": 73,
        "x2": 208,
        "y2": 73,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_4",
        "x1": 208,
        "y1": 73,
        "x2": 327,
        "y2": 73
      },
      {
        "id": "w_b1_4",
        "x1": 80,
        "y1": 322,
        "x2": 185,
        "y2": 322
      },
      {
        "id": "w_b2_4",
        "x1": 221,
        "y1": 322,
        "x2": 327,
        "y2": 322
      },
      {
        "id": "w_l1_4",
        "x1": 80,
        "y1": 73,
        "x2": 80,
        "y2": 171
      },
      {
        "id": "w_l2_4",
        "x1": 80,
        "y1": 207,
        "x2": 80,
        "y2": 322
      },
      {
        "id": "w_r1_4",
        "x1": 327,
        "y1": 73,
        "x2": 327,
        "y2": 186
      },
      {
        "id": "w_r2_4",
        "x1": 327,
        "y1": 222,
        "x2": 327,
        "y2": 322
      },
      {
        "id": "iw1_4",
        "x1": 120,
        "y1": 167,
        "x2": 287,
        "y2": 167
      },
      {
        "id": "iw2_4",
        "x1": 203,
        "y1": 167,
        "x2": 203,
        "y2": 282
      },
      {
        "id": "rot_block_4",
        "x1": 211,
        "y1": 176,
        "x2": 251,
        "y2": 176
      }
    ],
    "arrows": [
      {
        "id": "arr_4_1",
        "type": "straight",
        "startX": 231,
        "startY": 249,
        "endX": 231,
        "endY": 222,
        "dir": "up"
      },
      {
        "id": "arr_4_2",
        "type": "straight",
        "startX": 190,
        "startY": 118,
        "endX": 190,
        "endY": 91,
        "dir": "up"
      },
      {
        "id": "arr_4_3",
        "type": "straight",
        "startX": 226,
        "startY": 200,
        "endX": 250,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_4_4",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_4_5",
        "type": "straight",
        "startX": 286,
        "startY": 220,
        "endX": 262,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_4_6",
        "type": "straight",
        "startX": 220,
        "startY": 304,
        "endX": 220,
        "endY": 280,
        "dir": "up"
      },
      {
        "id": "arr_4_7",
        "type": "straight",
        "startX": 220,
        "startY": 232,
        "endX": 220,
        "endY": 208,
        "dir": "up"
      },
      {
        "id": "arr_4_8",
        "type": "straight",
        "startX": 72,
        "startY": 316,
        "endX": 72,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_4_9",
        "type": "straight",
        "startX": 280,
        "startY": 200,
        "endX": 304,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_4_10",
        "type": "straight",
        "startX": 200,
        "startY": 298,
        "endX": 200,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_4_11",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_4_12",
        "type": "straight",
        "startX": 238,
        "startY": 286,
        "endX": 238,
        "endY": 262,
        "dir": "up"
      },
      {
        "id": "arr_4_13",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_4_14",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_4",
        "x": 231,
        "y": 204,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 5,
    "name": "Challenge HARD 5",
    "walls": [
      {
        "id": "w_t1_5",
        "x1": 65,
        "y1": 66,
        "x2": 193,
        "y2": 66
      },
      {
        "id": "w_t2_5",
        "x1": 229,
        "y1": 66,
        "x2": 334,
        "y2": 66
      },
      {
        "id": "w_b1_5",
        "x1": 65,
        "y1": 330,
        "x2": 185,
        "y2": 330
      },
      {
        "id": "w_b2_5",
        "x1": 221,
        "y1": 330,
        "x2": 334,
        "y2": 330
      },
      {
        "id": "w_l1_5",
        "x1": 65,
        "y1": 66,
        "x2": 65,
        "y2": 173
      },
      {
        "id": "w_l2_5",
        "x1": 65,
        "y1": 209,
        "x2": 65,
        "y2": 330
      },
      {
        "id": "w_r1_5",
        "x1": 334,
        "y1": 66,
        "x2": 334,
        "y2": 172
      },
      {
        "id": "bg_r_5",
        "x1": 334,
        "y1": 172,
        "x2": 334,
        "y2": 208,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_5",
        "x1": 334,
        "y1": 208,
        "x2": 334,
        "y2": 330
      },
      {
        "id": "iw1_5",
        "x1": 164,
        "y1": 163,
        "x2": 234,
        "y2": 163
      },
      {
        "id": "iw2_5",
        "x1": 234,
        "y1": 163,
        "x2": 234,
        "y2": 233
      },
      {
        "id": "iw3_5",
        "x1": 164,
        "y1": 233,
        "x2": 234,
        "y2": 233
      },
      {
        "id": "rot_block_5",
        "x1": 207,
        "y1": 162,
        "x2": 247,
        "y2": 162
      }
    ],
    "arrows": [
      {
        "id": "arr_5_1",
        "type": "straight",
        "startX": 289,
        "startY": 190,
        "endX": 316,
        "endY": 190,
        "dir": "right"
      },
      {
        "id": "arr_5_2",
        "type": "straight",
        "startX": 78,
        "startY": 200,
        "endX": 102,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_5_3",
        "type": "straight",
        "startX": 220,
        "startY": 84,
        "endX": 220,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_5_4",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_5_5",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_5_6",
        "type": "straight",
        "startX": 200,
        "startY": 244,
        "endX": 200,
        "endY": 268,
        "dir": "down"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_5",
        "x": 227,
        "y": 190,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 6,
    "name": "Challenge HARD 6",
    "walls": [
      {
        "id": "w_t1_6",
        "x1": 71,
        "y1": 79,
        "x2": 187,
        "y2": 79
      },
      {
        "id": "w_t2_6",
        "x1": 223,
        "y1": 79,
        "x2": 320,
        "y2": 79
      },
      {
        "id": "w_b1_6",
        "x1": 71,
        "y1": 317,
        "x2": 185,
        "y2": 317
      },
      {
        "id": "w_b2_6",
        "x1": 221,
        "y1": 317,
        "x2": 320,
        "y2": 317
      },
      {
        "id": "w_l1_6",
        "x1": 71,
        "y1": 79,
        "x2": 71,
        "y2": 174
      },
      {
        "id": "w_l2_6",
        "x1": 71,
        "y1": 210,
        "x2": 71,
        "y2": 317
      },
      {
        "id": "w_r1_6",
        "x1": 320,
        "y1": 79,
        "x2": 320,
        "y2": 184
      },
      {
        "id": "bg_r_6",
        "x1": 320,
        "y1": 184,
        "x2": 320,
        "y2": 220,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_6",
        "x1": 320,
        "y1": 220,
        "x2": 320,
        "y2": 317
      },
      {
        "id": "iw1_6",
        "x1": 150,
        "y1": 114,
        "x2": 150,
        "y2": 282
      },
      {
        "id": "iw2_6",
        "x1": 240,
        "y1": 114,
        "x2": 240,
        "y2": 282
      },
      {
        "id": "rot_block_6",
        "x1": 203,
        "y1": 174,
        "x2": 243,
        "y2": 174
      }
    ],
    "arrows": [
      {
        "id": "arr_6_1",
        "type": "straight",
        "startX": 275,
        "startY": 202,
        "endX": 302,
        "endY": 202,
        "dir": "right"
      },
      {
        "id": "arr_6_2",
        "type": "straight",
        "startX": 200,
        "startY": 188,
        "endX": 200,
        "endY": 212,
        "dir": "down"
      },
      {
        "id": "arr_6_3",
        "type": "straight",
        "startX": 232,
        "startY": 328,
        "endX": 208,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_6_4",
        "type": "straight",
        "startX": 304,
        "startY": 328,
        "endX": 280,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_6_5",
        "type": "straight",
        "startX": 192,
        "startY": 328,
        "endX": 168,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_6_6",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      },
      {
        "id": "arr_6_7",
        "type": "straight",
        "startX": 200,
        "startY": 226,
        "endX": 200,
        "endY": 250,
        "dir": "down"
      },
      {
        "id": "arr_6_8",
        "type": "straight",
        "startX": 200,
        "startY": 120,
        "endX": 200,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_6_9",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      },
      {
        "id": "arr_6_10",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_6_11",
        "type": "straight",
        "startX": 120,
        "startY": 200,
        "endX": 96,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_6_12",
        "type": "straight",
        "startX": 120,
        "startY": 328,
        "endX": 96,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_6_13",
        "type": "straight",
        "startX": 328,
        "startY": 84,
        "endX": 328,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_6_14",
        "type": "straight",
        "startX": 200,
        "startY": 280,
        "endX": 200,
        "endY": 304,
        "dir": "down"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_6",
        "x": 223,
        "y": 202,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 7,
    "name": "Challenge HARD 7",
    "walls": [
      {
        "id": "w_t1_7",
        "x1": 76,
        "y1": 72,
        "x2": 192,
        "y2": 72
      },
      {
        "id": "w_t2_7",
        "x1": 228,
        "y1": 72,
        "x2": 327,
        "y2": 72
      },
      {
        "id": "w_b1_7",
        "x1": 76,
        "y1": 324,
        "x2": 170,
        "y2": 324
      },
      {
        "id": "w_b2_7",
        "x1": 206,
        "y1": 324,
        "x2": 327,
        "y2": 324
      },
      {
        "id": "w_l1_7",
        "x1": 76,
        "y1": 72,
        "x2": 76,
        "y2": 176
      },
      {
        "id": "w_l2_7",
        "x1": 76,
        "y1": 212,
        "x2": 76,
        "y2": 324
      },
      {
        "id": "w_r1_7",
        "x1": 327,
        "y1": 72,
        "x2": 327,
        "y2": 169
      },
      {
        "id": "bg_r_7",
        "x1": 327,
        "y1": 169,
        "x2": 327,
        "y2": 205,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_7",
        "x1": 327,
        "y1": 205,
        "x2": 327,
        "y2": 324
      },
      {
        "id": "iw1_7",
        "x1": 156,
        "y1": 153,
        "x2": 246,
        "y2": 153
      },
      {
        "id": "iw2_7",
        "x1": 246,
        "y1": 153,
        "x2": 246,
        "y2": 243
      },
      {
        "id": "iw3_7",
        "x1": 156,
        "y1": 243,
        "x2": 246,
        "y2": 243
      },
      {
        "id": "rot_block_7",
        "x1": 209,
        "y1": 159,
        "x2": 249,
        "y2": 159
      }
    ],
    "arrows": [
      {
        "id": "arr_7_1",
        "type": "straight",
        "startX": 229,
        "startY": 232,
        "endX": 229,
        "endY": 205,
        "dir": "up"
      },
      {
        "id": "arr_7_2",
        "type": "straight",
        "startX": 282,
        "startY": 187,
        "endX": 309,
        "endY": 187,
        "dir": "right"
      },
      {
        "id": "arr_7_3",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 316
          },
          {
            "x": 72,
            "y": 316
          },
          {
            "x": 72,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_7_4",
        "type": "straight",
        "startX": 72,
        "startY": 84,
        "endX": 72,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_7_5",
        "type": "straight",
        "startX": 96,
        "startY": 180,
        "endX": 120,
        "endY": 180,
        "dir": "right"
      },
      {
        "id": "arr_7_6",
        "type": "straight",
        "startX": 200,
        "startY": 84,
        "endX": 200,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_7_7",
        "type": "straight",
        "startX": 180,
        "startY": 298,
        "endX": 180,
        "endY": 322,
        "dir": "down"
      },
      {
        "id": "arr_7_8",
        "type": "straight",
        "startX": 212,
        "startY": 200,
        "endX": 188,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_7_9",
        "type": "straight",
        "startX": 220,
        "startY": 84,
        "endX": 220,
        "endY": 60,
        "dir": "up"
      },
      {
        "id": "arr_7_10",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_7_11",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_7_12",
        "type": "straight",
        "startX": 238,
        "startY": 212,
        "endX": 238,
        "endY": 188,
        "dir": "up"
      },
      {
        "id": "arr_7_13",
        "type": "straight",
        "startX": 200,
        "startY": 316,
        "endX": 200,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_7_14",
        "type": "straight",
        "startX": 316,
        "startY": 328,
        "endX": 340,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_7_15",
        "type": "straight",
        "startX": 84,
        "startY": 180,
        "endX": 60,
        "endY": 180,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_7",
        "x": 229,
        "y": 187,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 8,
    "name": "Challenge HARD 8",
    "walls": [
      {
        "id": "w_t1_8",
        "x1": 81,
        "y1": 65,
        "x2": 196,
        "y2": 65
      },
      {
        "id": "w_t2_8",
        "x1": 232,
        "y1": 65,
        "x2": 334,
        "y2": 65
      },
      {
        "id": "w_b1_8",
        "x1": 81,
        "y1": 331,
        "x2": 180,
        "y2": 331
      },
      {
        "id": "w_b2_8",
        "x1": 216,
        "y1": 331,
        "x2": 334,
        "y2": 331
      },
      {
        "id": "w_l1_8",
        "x1": 81,
        "y1": 65,
        "x2": 81,
        "y2": 177
      },
      {
        "id": "w_l2_8",
        "x1": 81,
        "y1": 213,
        "x2": 81,
        "y2": 331
      },
      {
        "id": "w_r1_8",
        "x1": 334,
        "y1": 65,
        "x2": 334,
        "y2": 181
      },
      {
        "id": "bg_r_8",
        "x1": 334,
        "y1": 181,
        "x2": 334,
        "y2": 217,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_r2_8",
        "x1": 334,
        "y1": 217,
        "x2": 334,
        "y2": 331
      },
      {
        "id": "iw1_8",
        "x1": 121,
        "y1": 115,
        "x2": 171,
        "y2": 115
      },
      {
        "id": "iw2_8",
        "x1": 244,
        "y1": 281,
        "x2": 294,
        "y2": 281
      },
      {
        "id": "rot_block_8",
        "x1": 215,
        "y1": 171,
        "x2": 255,
        "y2": 171
      }
    ],
    "arrows": [
      {
        "id": "arr_8_1",
        "type": "straight",
        "startX": 235,
        "startY": 244,
        "endX": 235,
        "endY": 217,
        "dir": "up"
      },
      {
        "id": "arr_8_2",
        "type": "straight",
        "startX": 289,
        "startY": 199,
        "endX": 316,
        "endY": 199,
        "dir": "right"
      },
      {
        "id": "arr_8_3",
        "type": "straight",
        "startX": 286,
        "startY": 200,
        "endX": 262,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_8_4",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 226
          },
          {
            "x": 200,
            "y": 226
          },
          {
            "x": 200,
            "y": 250
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_8_5",
        "type": "straight",
        "startX": 200,
        "startY": 60,
        "endX": 200,
        "endY": 84,
        "dir": "down"
      },
      {
        "id": "arr_8_6",
        "type": "straight",
        "startX": 220,
        "startY": 156,
        "endX": 220,
        "endY": 132,
        "dir": "up"
      },
      {
        "id": "arr_8_7",
        "type": "straight",
        "startX": 72,
        "startY": 316,
        "endX": 72,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_8_8",
        "type": "straight",
        "startX": 220,
        "startY": 250,
        "endX": 220,
        "endY": 226,
        "dir": "up"
      },
      {
        "id": "arr_8_9",
        "type": "straight",
        "startX": 192,
        "startY": 200,
        "endX": 168,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_8_10",
        "type": "straight",
        "startX": 232,
        "startY": 200,
        "endX": 208,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_8_11",
        "type": "straight",
        "startX": 96,
        "startY": 220,
        "endX": 120,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_8_12",
        "type": "straight",
        "startX": 138,
        "startY": 200,
        "endX": 114,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_8_13",
        "type": "straight",
        "startX": 200,
        "startY": 132,
        "endX": 200,
        "endY": 156,
        "dir": "down"
      },
      {
        "id": "arr_8_14",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_8_15",
        "type": "straight",
        "startX": 220,
        "startY": 102,
        "endX": 220,
        "endY": 78,
        "dir": "up"
      },
      {
        "id": "arr_8_16",
        "type": "straight",
        "startX": 220,
        "startY": 304,
        "endX": 220,
        "endY": 280,
        "dir": "up"
      },
      {
        "id": "arr_8_17",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 316
          },
          {
            "x": 200,
            "y": 316
          },
          {
            "x": 200,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_8_18",
        "type": "straight",
        "startX": 286,
        "startY": 220,
        "endX": 262,
        "endY": 220,
        "dir": "left"
      },
      {
        "id": "arr_8_19",
        "type": "straight",
        "startX": 256,
        "startY": 268,
        "endX": 256,
        "endY": 244,
        "dir": "up"
      },
      {
        "id": "arr_8_20",
        "type": "bent",
        "points": [
          {
            "x": 56,
            "y": 84
          },
          {
            "x": 72,
            "y": 84
          },
          {
            "x": 72,
            "y": 60
          }
        ],
        "dir": "up"
      },
      {
        "id": "arr_8_21",
        "type": "straight",
        "startX": 268,
        "startY": 180,
        "endX": 244,
        "endY": 180,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_8",
        "x": 235,
        "y": 199,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 9,
    "name": "Challenge HARD 9",
    "walls": [
      {
        "id": "w_t1_9",
        "x1": 66,
        "y1": 78,
        "x2": 181,
        "y2": 78
      },
      {
        "id": "bg_t_9",
        "x1": 181,
        "y1": 78,
        "x2": 217,
        "y2": 78,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_9",
        "x1": 217,
        "y1": 78,
        "x2": 320,
        "y2": 78
      },
      {
        "id": "w_b1_9",
        "x1": 66,
        "y1": 318,
        "x2": 170,
        "y2": 318
      },
      {
        "id": "w_b2_9",
        "x1": 206,
        "y1": 318,
        "x2": 320,
        "y2": 318
      },
      {
        "id": "w_l1_9",
        "x1": 66,
        "y1": 78,
        "x2": 66,
        "y2": 178
      },
      {
        "id": "w_l2_9",
        "x1": 66,
        "y1": 214,
        "x2": 66,
        "y2": 318
      },
      {
        "id": "w_r1_9",
        "x1": 320,
        "y1": 78,
        "x2": 320,
        "y2": 192
      },
      {
        "id": "w_r2_9",
        "x1": 320,
        "y1": 228,
        "x2": 320,
        "y2": 318
      },
      {
        "id": "iw1_9",
        "x1": 101,
        "y1": 153,
        "x2": 285,
        "y2": 153
      },
      {
        "id": "iw2_9",
        "x1": 101,
        "y1": 243,
        "x2": 285,
        "y2": 243
      },
      {
        "id": "rot_block_9",
        "x1": 201,
        "y1": 182,
        "x2": 241,
        "y2": 182
      }
    ],
    "arrows": [
      {
        "id": "arr_9_1",
        "type": "straight",
        "startX": 199,
        "startY": 123,
        "endX": 199,
        "endY": 96,
        "dir": "up"
      },
      {
        "id": "arr_9_2",
        "type": "straight",
        "startX": 174,
        "startY": 328,
        "endX": 150,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_9_3",
        "type": "straight",
        "startX": 102,
        "startY": 200,
        "endX": 78,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_9_4",
        "type": "straight",
        "startX": 304,
        "startY": 200,
        "endX": 280,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_9_5",
        "type": "straight",
        "startX": 156,
        "startY": 200,
        "endX": 132,
        "endY": 200,
        "dir": "left"
      },
      {
        "id": "arr_9_6",
        "type": "straight",
        "startX": 280,
        "startY": 328,
        "endX": 304,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_9_7",
        "type": "straight",
        "startX": 188,
        "startY": 200,
        "endX": 212,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_9_8",
        "type": "straight",
        "startX": 102,
        "startY": 328,
        "endX": 78,
        "endY": 328,
        "dir": "left"
      },
      {
        "id": "arr_9_9",
        "type": "straight",
        "startX": 316,
        "startY": 220,
        "endX": 340,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_9_10",
        "type": "straight",
        "startX": 96,
        "startY": 220,
        "endX": 120,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_9_11",
        "type": "straight",
        "startX": 180,
        "startY": 316,
        "endX": 180,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_9_12",
        "type": "straight",
        "startX": 150,
        "startY": 220,
        "endX": 174,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_9_13",
        "type": "straight",
        "startX": 226,
        "startY": 328,
        "endX": 250,
        "endY": 328,
        "dir": "right"
      },
      {
        "id": "arr_9_14",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 316
          },
          {
            "x": 200,
            "y": 316
          },
          {
            "x": 200,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_9_15",
        "type": "straight",
        "startX": 188,
        "startY": 220,
        "endX": 212,
        "endY": 220,
        "dir": "right"
      },
      {
        "id": "arr_9_16",
        "type": "straight",
        "startX": 180,
        "startY": 262,
        "endX": 180,
        "endY": 286,
        "dir": "down"
      },
      {
        "id": "arr_9_17",
        "type": "straight",
        "startX": 316,
        "startY": 72,
        "endX": 340,
        "endY": 72,
        "dir": "right"
      },
      {
        "id": "arr_9_18",
        "type": "straight",
        "startX": 328,
        "startY": 316,
        "endX": 328,
        "endY": 340,
        "dir": "down"
      },
      {
        "id": "arr_9_19",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_9_20",
        "type": "straight",
        "startX": 84,
        "startY": 72,
        "endX": 60,
        "endY": 72,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_9",
        "x": 221,
        "y": 210,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  },
  {
    "id": 10,
    "name": "Challenge HARD 10",
    "walls": [
      {
        "id": "w_t1_10",
        "x1": 72,
        "y1": 71,
        "x2": 186,
        "y2": 71
      },
      {
        "id": "bg_t_10",
        "x1": 186,
        "y1": 71,
        "x2": 222,
        "y2": 71,
        "isBreakable": true,
        "maxHp": 2,
        "hp": 2
      },
      {
        "id": "w_t2_10",
        "x1": 222,
        "y1": 71,
        "x2": 327,
        "y2": 71
      },
      {
        "id": "w_b1_10",
        "x1": 72,
        "y1": 325,
        "x2": 180,
        "y2": 325
      },
      {
        "id": "w_b2_10",
        "x1": 216,
        "y1": 325,
        "x2": 327,
        "y2": 325
      },
      {
        "id": "w_l1_10",
        "x1": 72,
        "y1": 71,
        "x2": 72,
        "y2": 180
      },
      {
        "id": "w_l2_10",
        "x1": 72,
        "y1": 216,
        "x2": 72,
        "y2": 325
      },
      {
        "id": "w_r1_10",
        "x1": 327,
        "y1": 71,
        "x2": 327,
        "y2": 178
      },
      {
        "id": "w_r2_10",
        "x1": 327,
        "y1": 214,
        "x2": 327,
        "y2": 325
      },
      {
        "id": "iw1_10",
        "x1": 117,
        "y1": 198,
        "x2": 174,
        "y2": 198
      },
      {
        "id": "iw2_10",
        "x1": 224,
        "y1": 198,
        "x2": 282,
        "y2": 198
      },
      {
        "id": "iw3_10",
        "x1": 199,
        "y1": 116,
        "x2": 199,
        "y2": 173
      },
      {
        "id": "iw4_10",
        "x1": 199,
        "y1": 223,
        "x2": 199,
        "y2": 280
      },
      {
        "id": "rot_block_10",
        "x1": 207,
        "y1": 168,
        "x2": 247,
        "y2": 168
      }
    ],
    "arrows": [
      {
        "id": "arr_10_1",
        "type": "straight",
        "startX": 204,
        "startY": 116,
        "endX": 204,
        "endY": 89,
        "dir": "up"
      },
      {
        "id": "arr_10_2",
        "type": "straight",
        "startX": 316,
        "startY": 200,
        "endX": 340,
        "endY": 200,
        "dir": "right"
      },
      {
        "id": "arr_10_3",
        "type": "bent",
        "points": [
          {
            "x": 184,
            "y": 316
          },
          {
            "x": 200,
            "y": 316
          },
          {
            "x": 200,
            "y": 340
          }
        ],
        "dir": "down"
      },
      {
        "id": "arr_10_4",
        "type": "straight",
        "startX": 84,
        "startY": 200,
        "endX": 60,
        "endY": 200,
        "dir": "left"
      }
    ],
    "rotatableGates": [
      {
        "id": "rot_10",
        "x": 227,
        "y": 196,
        "angle": 0,
        "deflectDir": "up",
        "isRotatable": true
      }
    ],
    "lives": 2
  }
]
};

// Daily Puzzle Generator
export function getDailyLevel() {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
  const pool = [...CHALLENGE_LEVELS.medium, ...CHALLENGE_LEVELS.hard, ...ALL_100_LEVELS.slice(50, 99)];
  const picked = JSON.parse(JSON.stringify(pool[dayOfYear % pool.length]));
  picked.id = 'daily';
  picked.name = `Daily ${today.getDate()}/${today.getMonth() + 1}`;
  return picked;
}

// Procedural Level Accessor
export function generateProceduralLevel(levelNum, isChallenge = false, tier = 'easy') {
  if (!isChallenge && levelNum <= ALL_100_LEVELS.length) {
    return JSON.parse(JSON.stringify(ALL_100_LEVELS[levelNum - 1]));
  }
  if (isChallenge) {
    const list = CHALLENGE_LEVELS[tier] || CHALLENGE_LEVELS.easy;
    const idx = (levelNum - 1) % list.length;
    return JSON.parse(JSON.stringify(list[idx]));
  }
  const idx = (levelNum - 1) % ALL_100_LEVELS.length;
  return JSON.parse(JSON.stringify(ALL_100_LEVELS[idx]));
}

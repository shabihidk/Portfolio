/** Encode a public-folder path (handles spaces in filenames). */
export function pub(path: string): string {
  return "/" + path.split("/").map(encodeURIComponent).join("/");
}

export const assets = {
  profile: pub("shabih.jpeg"),
  linkStart: pub("link-start.mp4"),
  suno: {
    hero: pub("sunoaid/sunoaid.png"),
    complaints: pub("sunoaid/complaints.png"),
    processing: pub("sunoaid/complaint processing.png"),
    users: pub("sunoaid/users.png"),
  },
  driver: {
    video: pub("driveraid/DriverAid Test.mp4"),
    confusionMatrix: pub("driveraid/confusion_matrix.png"),
    datasetBalance: pub("driveraid/dataset_balance.png"),
    datasetSplits: pub("driveraid/dataset_splits.png"),
    efficiency: pub("driveraid/efficiency.png"),
    generalization: pub("driveraid/generalization.png"),
    metricsSummary: pub("driveraid/metrics_summary.png"),
    trainingCurves: pub("driveraid/training_curves.png"),
  },
  gym: {
    demo: pub("gymapp/demovideo.mp4"),
    wireframes: pub("gymapp/wireframes.png"),
    stats: pub("gymapp/statspageMAIN.jpeg"),
    logWorkout: pub("gymapp/logpage_workout.jpeg"),
    logTutorial: pub("gymapp/logpage_tutorials.jpeg"),
    member: pub("gymapp/memberpage.jpeg"),
    memberPay: pub("gymapp/memberpage_payment.jpeg"),
    memberProfile: pub("gymapp/memberpage_profile.jpeg"),
    nutrition: pub("gymapp/nutritionpage.jpeg"),
  },
  filters: {
    filtering: pub("gaussian blur/filtering.png"),
    stats: pub("gaussian blur/stats.png"),
    tester: pub("gaussian blur/tester.png"),
  },
  mazer: {
    start: pub("Astar mazer/start screen.png"),
    gameplay: pub("Astar mazer/maze game.png"),
    win: pub("Astar mazer/win screen.png"),
    leaderboard: pub("Astar mazer/leaderboard.png"),
  },
  archive: {
    signature: {
      demo: pub("signature cluster tool/demovideo.mp4"),
      original: pub("signature cluster tool/original correlation matrix.png"),
      permuted: pub("signature cluster tool/permutated.png"),
      clustered: pub("signature cluster tool/clustered.png"),
    },
  },
} as const;

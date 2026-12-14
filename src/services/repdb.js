const REPDB_DATA_URL =
  "https://exercise-dataset.com/exercises.json";

const REPDB_IMAGE_BASE_URL =
  "https://exercise-dataset.com/";

let repdbExercisesPromise;

const normalizeExerciseName = (name = "") =>
  name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]/g, "");

const getRepDBExercises = async () => {
  if (!repdbExercisesPromise) {
    repdbExercisesPromise = fetch(REPDB_DATA_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            `RepDB request failed (${response.status})`
          );
        }

        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data.exercises)) {
          throw new Error(
            "RepDB returned an unexpected dataset format"
          );
        }

        return data.exercises;
      })
      .catch((error) => {
        repdbExercisesPromise = null;
        throw error;
      });
  }

  return repdbExercisesPromise;
};

const getRepDBImagePath = (repdbExercise) => {
  const poses = repdbExercise?.images?.flat;

  if (!poses) return null;

  const imagePath =
    poses.peak || poses.main || poses.start;

  return imagePath
    ? new URL(imagePath, REPDB_IMAGE_BASE_URL).href
    : null;
};

export const addRepDBImages = async (atlasExercises) => {
  const repdbExercises = await getRepDBExercises();

  const repdbByName = new Map(
    repdbExercises.map((exercise) => [
      normalizeExerciseName(exercise.name_en),
      exercise,
    ])
  );

  return atlasExercises.map((exercise) => {
    const match = repdbByName.get(
      normalizeExerciseName(exercise.name)
    );

    const repdbImage = getRepDBImagePath(match);

    return {
      ...exercise,
      image: repdbImage || exercise.image,
      repdbImage: Boolean(repdbImage),
    };
  });
};
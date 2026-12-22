const tar = require("tar");

const source = process.argv[2];
const destination = process.argv[3];

/*
 * This extracts the <$2> tar file and places the resulting files into the
 * directory specified by <$3>.
 */
tar
  .extract({
    file: source,
    cwd: destination,
    onwarn: (code, message, data) => {
      console.warn(
        `tar warning while extracting ${source}: [${code}] ${message}`,
      );
      if (data instanceof Error) {
        console.warn(data);
      }
    },
  })
  .then(
    () => process.exit(0),
    (error) => {
      console.error(`Failed to extract ${source}:`, error);
      process.exit(1);
    },
  );

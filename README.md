## batch-image-resizer

This utility will resize images within a given directory to a `resized` folder within that directory, reducing the maximum dimension to a specified pixel amount (default: 1800).

To run, first compile with `tsc` and then run `node dist/batch-image-resizer.js <DIRECTORY_PATH>`

You can combine them with:

```
tsc; node dist/batch-image-resizer.js <DIRECTORY_PATH>
```
import sharp from 'sharp'
import * as fs from 'node:fs';

const MAX_LARGEST_DIMENSION = 1800

if (process.argv.length < 3) {
    console.error('Please provide a directory path as an argument.')
    process.exit(1)
}

const dirPath = process.argv[2]
console.log(`\nProcessing images in directory: ${dirPath}`)

const files = fs.readdirSync(dirPath)

for (const file of files) {
    const filePath = `${dirPath}/${file}`
    console.log(`Processing file: ${filePath}`)

    // Construct sharp instance and get metadata
    const instance = sharp(filePath)

    let metadata: sharp.Metadata
    
    // Skip files without readable metadata
    try {
        metadata = await instance.metadata()
    } catch (error) {
        console.error(`The following is either not a file or not an image file with readable metadata and will be skipped: "${filePath}"`)
        continue
    }

    // Calculate scale factor based on largest dimension
    const widthIsLarger = metadata.width && metadata.height && metadata.width > metadata.height
    const largestDimension = widthIsLarger ? metadata.width : metadata.height
    const scaleFactor = largestDimension && largestDimension > MAX_LARGEST_DIMENSION
        ? MAX_LARGEST_DIMENSION / largestDimension
        : 1

    // Calculate new dimensions and set output file path
    const resizedWidth = Math.round(metadata.width! * scaleFactor)
    const resizedHeight = Math.round(metadata.height! * scaleFactor)
    const outputFilePath = `${dirPath}/resized/${file}`

    console.log(`Resizing to ${resizedWidth}x${resizedHeight} & saving to ${outputFilePath}`)

    // Ensure output directory exists
    fs.mkdirSync(`${dirPath}/resized`, { recursive: true })

    // Resize and save the image
    await instance
        .resize(resizedWidth, resizedHeight)
        .toFile(outputFilePath)
}

console.log(`\nBatch image resizing complete!\n`)
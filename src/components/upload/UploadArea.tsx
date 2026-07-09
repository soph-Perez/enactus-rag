import uploadButton from "../../assets/images/upload/upload-cloud-button.png"

const UploadArea = () => {
  return(
    <div className="flex flex-col items-center text-center px-8">
      <div className="border-2 border-dashed border-amber-300 rounded-md w-full flex flex-col items-center py-4 bg-[#FAF7EE]">
        <img
          src={uploadButton}
          className="h-15 w-auto"
        />
        <h3 className="font-bold">Drag and Drop Files Here</h3>
        <p className='text-gray-500'>or</p>
        <button className="px-8 py-2 bg-amber-300 font-semibold rounded-md">Choose Files</button>
        <p className='text-gray-500'>Supported Formats: </p>
        <p className='text-gray-500'>Max File Size: </p>
        <p></p>
      </div>
    </div>
  );
}

export default UploadArea;


const UploadHeader = () => {
  return(
    <div className='flex justify-between items-start w-full p-8'>
      <div className='flex-col'>
        <h1 className='text-2xl font-bold'>Upload</h1>
        <p className='text-gray-500'>Upload and Manage Documents</p>
      </div>
      <div>
        <button className="px-4 py-2 bg-amber-300 font-semibold rounded-md">
          Upload Files
        </button>
      </div>
    </div>
  );
}

export default UploadHeader;
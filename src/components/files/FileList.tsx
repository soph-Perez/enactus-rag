import uploadButton from "../../assets/images/upload/upload-cloud-button.png"

const FileList = () => {
  return(
    <div className="flex flex-col px-8 min-h-125">
      <div className="flex text-gray-500 gap-5">
        <p>All(0)</p>
        <p>Pending(0)</p>
        <p>Processed(0)</p>
      </div>
      <div className=" flex flex-col flex-1 justify-center items-center">
        <img
        src={uploadButton}
        className="h-25 w-25 rounded-full p-2 bg-[#FAF7EE]"
        />
        <h3 className="font-bold">No Files Found</h3>
        <p className="text-gray-500">Once files are uploaded, they will appear here for browsing and search.</p>
      </div>
    </div>
  );
}

export default FileList;
import PageHeader from '../components/common/PageHeader'
import UploadArea from '../components/upload/UploadArea';
import MetaDataForm from '../components/upload/MetaDataForm';

const UploadPage = () => {

  return (
    <div className='w-full'>
      <PageHeader
        title="Upload"
        description="Lorem ipsum dolor sit amet..." />
      <UploadArea />
      <MetaDataForm />
    </div>
  );
}

export default UploadPage;
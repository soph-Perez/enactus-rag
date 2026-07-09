import PageHeader from '../components/common/PageHeader'
import Search from "../components/common/Search";
import FileList from "../components/files/FileList"
import AdvancedSearch from '../components/files/AdvancedSearch';

const FilesPage = () => {

  return (
    <div className='w-full px-8'>
      <PageHeader
        title="Files"
        description="Lorem ipsum dolor sit amet..." />
      <Search />
      <div className='flex'>
        <div className='flex-3'>
          <FileList />
        </div>
        <div className='flex-1'>
          <AdvancedSearch />
        </div>
      </div>
    </div>
  );
}

export default FilesPage;
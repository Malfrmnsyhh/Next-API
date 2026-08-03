import Images from 'next/image';

const AnimeList = ({ title, image }) => {
  return (
    <div className=''>
      <Images src={image} alt={title} width={200} height={300} />
      <h3>{title}</h3>
    </div>
  );
};

export default AnimeList;

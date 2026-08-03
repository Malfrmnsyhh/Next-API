import AnimeList from './components/AnimeList';

const Home = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/top/anime?limit=20`, {
    next: { revalidate: 3600 },
  });
  const dataAnime = await res.json();
  console.log(dataAnime)

  return (
    <div className="grid grid-cols-4 gap-4">
      {dataAnime.data.map((anime) => (
        <AnimeList key={anime.mal_id} title={anime.title} image={anime.images.jpg.image_url} />
      ))}
    </div>
  )
}

export default Home;
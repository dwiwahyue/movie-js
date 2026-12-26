import { CaretRightOutlined } from "@ant-design/icons";
import CardMovie from "../components/Card";
import { imageUrl, trailerUrl } from "../services/api";
import { Link } from "react-router-dom";
import { useSearchMovie } from "../stores/searchMovie";
import { SkeletonDetail } from "../components/MovieSkeleton";

const DetailMovie = () => {
  const loading = useSearchMovie((state) => state.loading);
  const error = useSearchMovie((state) => state.error);

  const actorList = useSearchMovie((state) => state.actors);
  const detail = useSearchMovie((state) => state.details);
  const trailer = useSearchMovie((state) => state.trailers);
  const result = trailer.results.find(
    (video) =>
      video.site === "YouTube" &&
      video.type === "Trailer" &&
      video.official === true,
  );

  if (loading) {
    return <SkeletonDetail />;
  }

  if (error) {
    return <p className="text-4xl font-bold">Error: {error}</p>;
  }

  const total = detail.runtime;
  const h = Math.floor(total / 60);
  const m = total % 60;

  return (
    <>
      {/* Poster utama */}
      <div className="relative min-h-96 w-full flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center brightness-50 contrast-100"
          style={{ backgroundImage: `url(${imageUrl(detail.backdrop_path)})` }}
        />
        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6 p-4 md:p-6 w-full text-white">
          <div className="shrink-0">
            <img
              className="w-44 sm:w-52 md:w-60 rounded shadow-lg"
              src={imageUrl(detail.poster_path)}
              alt={detail.original_title}
            />
          </div>
          <div className="flex flex-col gap-2.5 w-full md:flex-1 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold">
              {detail.original_title} &#40;{detail.release_date.split("-")[0]}
              &#41;
            </h2>
            <p className="text-sm sm:text-base flex flex-wrap justify-center md:justify-start gap-x-2 gap-y-1">
              <span>&bull; {detail.release_date}</span>
              <span>
                &bull;{" "}
                {detail.genres.map((genre) => (
                  <span key={genre.id}>{genre.name}, </span>
                ))}
              </span>
              <span>
                &bull; {h}h {m}m
              </span>
            </p>
            <div className="flex flex-row gap-3 items-center justify-center md:justify-start">
              <p className="font-bold text-base sm:text-lg">
                {detail.vote_average.toFixed(1)}/10
              </p>

              <Link to={trailerUrl(result.key)} target="blank">
                <button className="px-2 text-white font-bold rounded-2xl h-10 hover:text-gray-300 hover:underline flex items-center gap-1">
                  <CaretRightOutlined />
                  Play Trailer
                </button>
              </Link>
            </div>
            <h3 className="italic text-lg sm:text-xl md:text-2xl">
              {detail.tagline}
            </h3>
            <h4 className="font-bold text-xl sm:text-2xl md:text-3xl">
              Overview
            </h4>
            <p className="text-sm sm:text-base leading-relaxed">
              {detail.overview}
            </p>
          </div>
        </div>
      </div>

      {/* Cast */}
      <div>
        <h3 className="text-2xl md:text-3xl ml-3 font-bold mt-5">
          Top 10 Billed Cast
        </h3>
        <div className="flex flex-row m-3 gap-4 overflow-x-auto pb-4">
          {actorList.slice(0, 10).map((actor) => (
            <CardMovie
              key={actor.id}
              poster={imageUrl(actor.profile_path)}
              title={actor.original_name}
              year={actor.character}
            />
          ))}
        </div>
      </div>
    </>
  );
};
export default DetailMovie;

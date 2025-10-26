import Blog from "./components/Blog";
import blogs from "./blogs.json";

export default function Home() {
  return (
    <div className="grid grid-cols-3 gap-5 border- border-black p-5">
      {blogs.map((blog)=><Blog key={blog.id} date={blog.date} title={blog.title} content={blog.content} id={blog.id} />)}
    </div>
  );
}

import blogs from "../../blogs.json"
import Blog from "../../components/Blog";

const BlogPage = async ({params}) => {
    const {id} = await params;
    const blog = blogs.find((blog) => blog.id === parseInt(id));
    console.log(blog)
    return (
        <Blog key={blog.id} date={blog.date} title={blog.title} content={blog.content} id={blog.id} />
    );
}

export default BlogPage;
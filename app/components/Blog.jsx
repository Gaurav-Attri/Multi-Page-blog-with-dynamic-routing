import ReadMoreButton from "./ReadMoreButton";

const Blog = ({date, title, content, id}) => {
    return (
        <div className="w-80 h-80 shadow-gray-400 shadow-lg rounded-xl p-3 flex flex-col justify-evenly bg-linear-to-tr from-white to-gray-100">
            <p className="text-gray-500">{date}</p>
            <h1 className="font-bold text-3xl">{title}</h1>
            <p className="text-gray-500">{content}</p>
            <ReadMoreButton id={id}/>
        </div>
    );
}

export default Blog;
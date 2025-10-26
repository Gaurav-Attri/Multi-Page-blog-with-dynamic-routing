"use client"
import { useRouter } from "next/navigation";


export default ({id}) => {
    const router = useRouter();

    const handleClick = () => {
        router.push(`/blog/${id}`);
    }

    return <button onClick={handleClick} className="bg-linear-to-tr from-blue-100 to-blue-300 w-fit rounded-lg p-1 cursor-pointer">Read More</button>
}
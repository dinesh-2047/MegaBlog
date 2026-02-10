import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData ? post.userId === userData.$id : false;

    useEffect(() => {
        if (slug) {
            console.log("slug in post page :", slug )
            appwriteService.getPost(slug).then((post) => {
                if (post) setPost(post);
                else navigate("/");
            });
        } else navigate("/");
    }, [slug, navigate]);

    const deletePost = () => {
        appwriteService.deletePost(post.$id).then((status) => {
            if (status) {
                appwriteService.deleteFile(post.featuredImage);
                navigate("/");
            }
        });
    };

    const authorLabel = isAuthor
        ? "You"
        : (post?.authorName || (post?.userId ? `@${post.userId.slice(0, 8)}` : "Unknown"))
    const createdLabel = post?.$createdAt
        ? new Date(post.$createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
        : "Recently"
    const readTime = post?.content
        ? Math.max(1, Math.round(post.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 220))
        : null

    return post ? (
        <div className="py-10">
            <Container>
                <div className="mx-auto w-full max-w-4xl">
                    <div className="relative overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow)]">
                        <div className="overflow-hidden rounded-xl border border-[color:var(--border)]">
                            <img
                                src={appwriteService.getFilePreview(post.featuredImage)}
                                alt={post.title}
                                className="h-full w-full object-cover"
                            />
                        </div>

                        {isAuthor && (
                            <div className="absolute right-6 top-6 flex gap-2">
                                <Link to={`/edit-post/${post.$id}`}>
                                    <Button bgColor="bg-[var(--accent)] hover:bg-[var(--accent-strong)]">
                                        Edit
                                    </Button>
                                </Link>
                                <Button bgColor="bg-rose-500 hover:bg-rose-600" onClick={deletePost}>
                                    Delete
                                </Button>
                            </div>
                        )}
                    </div>
                    <div className="mt-8">
                        <p className="text-sm font-semibold text-[var(--muted)]">{authorLabel}</p>
                        <h1 className="font-display mt-2 text-3xl font-semibold leading-tight text-[var(--text)] md:text-4xl">
                            {post.title}
                        </h1>
                        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[var(--muted)]">
                            <span className="meta-pill rounded-full px-3 py-1">{createdLabel}</span>
                            {readTime ? <span className="meta-pill rounded-full px-3 py-1">{readTime} min read</span> : null}
                            <span className="meta-pill rounded-full px-3 py-1">@megablog</span>
                        </div>
                    </div>
                    <div className="browser-css mt-8 rounded-2xl border border-[color:var(--border)] bg-[var(--surface)] p-6">
                        {parse(post.content)}
                    </div>
                </div>
            </Container>
        </div>
    ) : null;
}
import { useEffect, useRef, useState } from "react";

const InfiniteScroll = () => {
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const observer = useRef();
  const limit = 10;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPage(0);
    setHasMore(true);
    setData([]);
  }, [debouncedSearch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 300)

    return () => clearTimeout(timer)
  }, [search])

  useEffect(() => {
    const controller = new AbortController();
    const fetchData = async () => {
      try {
        setLoading(true);
        const url = debouncedSearch
          ? `https://dummyjson.com/products/search?skip=${page * limit}&limit=${limit}&q=${search}`
          : `https://dummyjson.com/products?skip=${page * limit}&limit=${limit}`;
        const res = await fetch(url, {
          signal: controller.signal,
        });

        const json = await res.json();

        setData((prev) => [...prev, ...json.products]);
        setHasMore(json.products.length === limit);
        setLoading(false);
      } catch (error) {
        if (error.name === "AbortError") {
          console.log("Request cancelled");
        } else {
          console.error(error);
        }
      }
    };

    fetchData();
    return () => {
      controller.abort();
    };
  }, [debouncedSearch, page, search]);

  const lastProductRef = (node) => {
    if (loading) return;

    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) {
        setPage((prev) => prev + 1);
      }
    });

    if (node) observer.current.observe(node);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          maxWidth: "400px",
          padding: "12px",
          marginBottom: "20px",
          border: "1px solid #ccc",
          borderRadius: "6px",
        }}
      />
      {data.map((item, index) => {
        const lastProduct = data.length - 1 === index;
        return (
          <>
            <div
              key={item.id}
              ref={lastProduct ? lastProductRef : null}
              style={{ padding: "20px" }}
            >
              {item.title}
            </div>
          </>
        );
      })}
    </div>
  );
};

export default InfiniteScroll;

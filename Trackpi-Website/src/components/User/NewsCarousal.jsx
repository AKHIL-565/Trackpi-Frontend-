import { useState, useEffect, useRef } from "react";
import baseURL from "../../Api Services/baseURL";
import "../../CSS/User/news.css";

function NewsCarousal() {
    const [cards, setCards] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [cardsPerView, setCardsPerView] = useState(4);
    const sliderRef = useRef(null);
    const transitionRef = useRef(true);
    const intervalRef = useRef(null);
    const touchStartX = useRef(0);
    const touchEndX = useRef(0);

    // Fetch news
    useEffect(() => {
        const getNews = async () => {
            try {
                const response = await baseURL.get("api/news/newsdetails");
                const sortedCards = response.data
                    .filter((card) => card.updatedAt)
                    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
                    .slice(0, 12);

                // Duplicating cards for infinite loop effect
                const newData = [...sortedCards, ...sortedCards, ...sortedCards, ...sortedCards];
                setCards(newData);
                setCurrentIndex(cardsPerView);
            } catch (e) {
                console.error(e);
            }
        };
        getNews();
    }, []);


    // Handle responsive cards per view
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) {
                setCardsPerView(2);
            } else if (window.innerWidth >= 640 && window.innerWidth < 1024) {
                setCardsPerView(3);
            } else {
                setCardsPerView(4);
            }
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const getLoopingCards = () => {
        if (cards.length === 0) return [];
        return [...cards.slice(-cardsPerView), ...cards, ...cards.slice(0, cardsPerView)];
    };

    const totalSlides = cards.length + 2 * cardsPerView;

    const handleNext = () => {
        transitionRef.current = true;
        setCurrentIndex((prevIndex) => prevIndex + 1);
    };

    const handlePrev = () => {
        transitionRef.current = true;
        setCurrentIndex((prevIndex) => prevIndex - 1);
    };

    // Handle seamless loop reset
    useEffect(() => {
        if (currentIndex >= totalSlides - cardsPerView) {
            setTimeout(() => {
                transitionRef.current = false; // Disable transition for instant jump
                setCurrentIndex(cardsPerView);
    
                // Re-enable transition after reset
                setTimeout(() => {
                    transitionRef.current = true;
                }, 10);
            }, 500); // Delay matches animation duration
        }
    
        if (currentIndex <= 0) {
            setTimeout(() => {
                transitionRef.current = false;
                setCurrentIndex(cards.length);
    
                // Re-enable transition after reset
                setTimeout(() => {
                    transitionRef.current = true;
                }, 10);
            }, 500);
        }
    }, [currentIndex, totalSlides, cards.length]);
    

    // Auto-slide function
    useEffect(() => {
        const startAutoSlide = () => {
            intervalRef.current = setInterval(() => {
                transitionRef.current = true;
                setCurrentIndex((prevIndex) => prevIndex + 1);
            }, 2500);
        };

        startAutoSlide();

        return () => clearInterval(intervalRef.current);
    }, []);

    // Pause auto-slide on hover
    const stopAutoSlide = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
    };

    const startAutoSlide = () => {
        stopAutoSlide();
        intervalRef.current = setInterval(() => {
            transitionRef.current = true;
            setCurrentIndex((prevIndex) => prevIndex + 1);
        }, 3000);
    };

    // ** SWIPE HANDLING **
    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchMove = (e) => {
        touchEndX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = () => {
        const diff = touchStartX.current - touchEndX.current;

        if (diff > 50) {
            // Swipe left → Next
            handleNext();
        } else if (diff < -50) {
            // Swipe right → Prev
            handlePrev();
        }
    };

    return (
        <>
            <div
                className="relative bg-gradient-to-r  from-[#FFC100] to-[#FF9D00] lg:px-6 px-[5px] py-[35px] sm:py-[30px] md:py-[40px] xl:py-[50px] 2xl:py-[70px] overflow-hidden news-main"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
                {cards.length > 0 ? (
                    <div className="relative overflow-visible news-sub-div" onMouseEnter={stopAutoSlide} onMouseLeave={startAutoSlide}>
                        <div
                            ref={sliderRef}
                            className="flex transition-transform duration-1000 ease-in-out"
                            style={{
                                transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`,
                                transition: transitionRef.current ? "transform 0.5s ease-in-out" : "none",
                            }}
                        >
                            {getLoopingCards().map((card, index) => {
                                const isActive = index === currentIndex + (cardsPerView - 1);
                                const isPrevious = index === currentIndex + (cardsPerView - 2);

                                return (
                                    <div
                                        key={index}
                                        className={`flex-shrink-0 px-[1.5rem] 2xl:px-[40px] overflow-visible transition-transform duration-700 ease-in-out news-card-main ${
                                            isActive ? "scale-[1.2]" : "scale-100"
                                        }`}
                                        style={{
                                            flex: `0 0 ${100 / cardsPerView}%`,
                                        }}
                                    >
                                        <div className="bg-white rounded-lg shadow-md overflow-hidden">
                                            <a href={card.newsLink || "#"} target="_blank" rel="noopener noreferrer">
                                            <img
    srcSet={`
        ${import.meta.env.VITE_SERVER_URL}${card.newsFile.replace("/uploads/", "/uploads/webp/").replace(".webp", "-small.webp")} 480w,
        ${import.meta.env.VITE_SERVER_URL}${card.newsFile.replace("/uploads/", "/uploads/webp/").replace(".webp", "-medium.webp")} 768w,
        ${import.meta.env.VITE_SERVER_URL}${card.newsFile.replace("/uploads/", "/uploads/webp/").replace(".webp", "-large.webp")} 1200w
    `}
    sizes="(max-width: 640px) 480px, (max-width: 1024px) 768px, 1200px"
    src={`${import.meta.env.VITE_SERVER_URL}${card.newsFile.replace("/uploads/", "/uploads/webp/")}`}
    alt={card.title || "News Image"}
    className="w-full h-auto rounded-lg transition-transform duration-500 ease-in-out"
    loading="lazy"
/>

                                            </a>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    <p className="text-gray-500 text-center">No News available</p>
                )}
                <button onClick={handlePrev} className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md nav-button">
                    ◀
                </button>
                <button onClick={handleNext} className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md nav-button">
                    ▶
                </button>
            </div>
        </>
    );
}

export default NewsCarousal;

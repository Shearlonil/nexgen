import React from 'react'

const CustomCarousel = ({ images, alt = "Slideshow image", withControls = false, withIndicators = false, themeColor="white" }) => {
    return (
        <div id="customCarousel" className="carousel carousel-overlay slide" data-bs-autoplay="true">
            <div className="carousel-inner rounded-5">
                {images.map((image, index) => (
                    <div  className="carousel-item" key={index}>
                        <img src={image} alt={`${alt} ${index + 1}`} className="d-block w-100" />
                    </div>
                ))}
            </div>
            <div className="carousel-overlay-controls">
                {withControls && (
                    <div className="d-flex gap-3">
                        <button className={`btn-icon btn-sm btn-subtle theme-secondary bg-${themeColor}`} type="button" data-bs-target="#customCarousel" data-bs-slide="prev">
                                <span className="carousel-icon-prev" aria-hidden="true"></span>
                                <span className="visually-hidden">Previous</span>
                        </button>
                        <button className={`btn-icon btn-sm btn-subtle theme-secondary bg-${themeColor}`} type="button" data-bs-target="#customCarousel" data-bs-slide="next">
                            <span className="carousel-icon-next" aria-hidden="true"></span>
                            <span className="visually-hidden">Next</span>
                        </button>
                    </div>
                )}
                {withIndicators && (
                    <div className="carousel-indicators">
                        {Array(images.length).fill(1).map((val, index) => (
                            <button className={`bg-${themeColor}`} key={index} type="button" data-bs-target="#customCarousel" data-bs-slide-to={index} aria-label={`Slide ${index + 1}`}></button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default CustomCarousel;

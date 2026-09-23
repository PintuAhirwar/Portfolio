"use client";
import Link from "next/link";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 2,
    spaceBetween: 30,
    slidesPerGroup: 1,
    centeredSlides: false,
    loop: true,
    autoplay: {
        delay: 4000,
    },
    breakpoints: {
        1200: {
            slidesPerView: 2,
        },
        992: {
            slidesPerView: 2,
        },
        768: {
            slidesPerView: 2,
        },
        576: {
            slidesPerView: 1,
        },
        0: {
            slidesPerView: 1,
        },
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
};

const testimonials = [
    {
        name: "CA Sarthak Jain",
        designation: "FAST Education",
        avatar: "/assets/imgs/testimonials/testimonials-1/sarthak.png",
        logo: "/assets/imgs/brands/brands-1/logo-1.png",
        link: "https://sarthakjainca.com",
        review:
            "Pintu has been associated with FAST Education for nearly 3 years, handling our design, academic content workflow and managing our Graphic Designing & DTP section. He has created Notes, Question Banks, Drone Charts, Thumbnails and creatives across our brands like FAST Edu, ProVidhya, and FAST Career. He also designed my personal portfolio website with great professional presentation and consistency.",
    },
    {
        name: "Shilpi Jain",
        designation: "Founder, TAXHUB Edu & Vidyanter",
        avatar: "/assets/imgs/testimonials/testimonials-1/shilpi.png",
        logo: "/assets/imgs/brands/brands-1/logo-6.png",
        link: "#",
        review:
            "Pintu has worked with us on academic and creative requirements for Taxhub Edu and Vidhyantar. He designed CA and CMA study materials, Question Banks, and institute branding. He has a great knack for converting complex academic content into clean, student-friendly and professional designs.",
    },
    {
        name: "CA Divyanshu Banzal",
        designation: "Founder, The Rapid Learner",
        avatar: "/assets/imgs/testimonials/testimonials-1/divyanshu.png",
        logo: "/assets/imgs/brands/brands-1/logo-4.png",
        link: "#",
        review:
            "Pintu built our brand identity from scratch — logo, social media creatives and graphic content. He also worked on CA Final Audit and CMA Final study materials, designing structured Notes and Question Banks with great turnaround time and creativity.",
    },
    {
        name: "CA Aman Agarwal",
        designation: "Founder, Aman Agarwal Classes",
        avatar: "/assets/imgs/testimonials/testimonials-1/aman.png",
        logo: "",
        link: "#",
        review:
            "I worked with Pintu on the design and presentation of CA Final Audit study material. He structured and presented professional-course content with great consistency and attention to detail. A dependable resource for study-material design.",
    },
    {
        name: "CS Poonam Makhija",
        designation: "CS Educator & Author",
        avatar: "/assets/imgs/testimonials/testimonials-1/poonam.png",
        logo: "",
        link: "#",
        review:
            "Pintu worked on the design and presentation of my CS academic books. He translated lengthy professional content into clean, structured and student-friendly layouts that are easy for students to navigate.",
    },
    {
        name: "CA Ayush Jain",
        designation: "Chartered Accountant",
        avatar: "/assets/imgs/testimonials/testimonials-1/ayush.png",
        logo: "",
        link: "#",
        review:
            "Pintu designed my Audit Concept Book and did a great job presenting the academic content in a clear, engaging format. He maintained a professional yet student-friendly approach throughout the book.",
    },
    {
        name: "CS Kirti Chaturvedi",
        designation: "CS Educator & Author",
        avatar: "/assets/imgs/testimonials/testimonials-1/kirti.png",
        logo: "",
        link: "#",
        review:
            "Pintu worked on the design of my CS Law book with a clear focus on readability and visual hierarchy. He understood the requirements of professional-course students and delivered a very clean, organized layout.",
    },
];

export default function Testimonials1() {
    return (
        <>
            <section className="section-testimonials-1 position-relative pt-120 pb-120 bg-900 overflow-hidden">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <h3 className="ds-3 mt-3 mb-3 text-primary-1">Client's Testimonials</h3>
                            <span className="fs-5 fw-medium text-200">
                                I believe that working hard and trying to learn every day will make me
                                <br />
                                improve in satisfying my customers.
                            </span>
                            <div className="row mt-8">
                                <Swiper {...swiperOptions} className="swiper slider-2 pt-2 pb-3">
                                    <div className="swiper-wrapper">
                                        {testimonials.map((item, idx) => (
                                            <SwiperSlide key={idx}>
                                                <div className="bg-white card-testimonial-1 p-lg-7 p-md-5 mx-3 mx-md-0 p-4 border-2 rounded-4 position-relative">
                                                    <div className="mb-6 logo" style={{ minHeight: "35px" }}>
                                                        {item.logo ? (
                                                            <img
                                                                src={item.logo}
                                                                alt="logo"
                                                                style={{ filter: "brightness(0) invert(0.7)", maxHeight: "35px" }}
                                                            />
                                                        ) : (
                                                            <div style={{ height: "35px" }} />
                                                        )}
                                                    </div>
                                                    <div className="d-flex mb-5">
                                                        <i className="ri-star-fill fs-7 text-primary-1" />
                                                        <i className="ri-star-fill fs-7 text-primary-1" />
                                                        <i className="ri-star-fill fs-7 text-primary-1" />
                                                        <i className="ri-star-fill fs-7 text-primary-1" />
                                                        <i className="ri-star-fill fs-7 text-primary-1" />
                                                    </div>
                                                    <h6 className="mb-7">"{item.review}"</h6>
                                                    <Link
                                                        href={item.link || "#"}
                                                        target={item.link?.startsWith("http") ? "_blank" : "_self"}
                                                        className="d-flex align-items-center"
                                                    >
                                                        <img className="icon_65 avatar" src={item.avatar} alt={item.name} />
                                                        <h6 className="ms-2 mb-0">
                                                            {item.name} <span className="fs-6 fw-regular"> - {item.designation}</span>
                                                        </h6>
                                                    </Link>
                                                    <div className="position-absolute top-0 end-0 m-5">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width={52} height={52} viewBox="0 0 52 52" fill="none">
                                                            <g clipPath="url(#clip0_551_13914)">
                                                                <path d="M0 29.7144H11.1428L3.71422 44.5715H14.8571L22.2857 29.7144V7.42871H0V29.7144Z" fill="#D1D5DB" />
                                                                <path d="M29.7148 7.42871V29.7144H40.8577L33.4291 44.5715H44.5719L52.0005 29.7144V7.42871H29.7148Z" fill="#D1D5DB" />
                                                            </g>
                                                            <defs><clipPath><rect width={52} height={52} fill="white" /></clipPath></defs>
                                                        </svg>
                                                    </div>
                                                </div>
                                            </SwiperSlide>
                                        ))}
                                    </div>
                                    <div className="swiper-pagination mt-4 position-relative" />
                                    <div className="text-center mt-8 position-relative z-3"></div>
                                </Swiper>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="shape-1 position-absolute bottom-0 start-50 z-1 ms-10 ps-10 d-none d-md-block">
                    <img className="position-relative z-1" src="/assets/imgs/testimonials/testimonials-1/man.png" alt="man" />
                    <div className="position-absolute top-50 start-50 translate-middle z-0 mt-5">
                        <img className="ribbonRotate" src="/assets/imgs/testimonials/testimonials-1/decorate.png" alt="" />
                    </div>
                </div>
            </section>
        </>
    );
}

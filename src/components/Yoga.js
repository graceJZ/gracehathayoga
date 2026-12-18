import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Divider from './Divider';
import TextLines from './TextLines';
import './Detail.css';
import './Yoga.css';

const Yoga = () => {
    const [module, setModule] = useState(undefined);
    const { yoga_id } = useParams();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/yoga.json');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setModule(data.find(mod => mod.yoga_id === yoga_id) || null);
            } catch (error) {
                console.error('Error fetching module:', error);
                setModule(null);
            }
        };

        fetchData();
    }, [yoga_id]);

    if (module === undefined) {
        return <div className="page-state">Loading…</div>;
    }
    if (module === null) {
        return <div className="page-state">We couldn't find that practice.</div>;
    }

    return (
        <article className="yoga">
            <section className="yoga-hero wrap">
                <div className="yoga-hero-text">
                    <span className="eyebrow">Practice</span>
                    <h1>{module.name}</h1>
                    <p className="yoga-tagline">{module.tagline}</p>
                    <Divider />
                    <div className="prose">
                        <TextLines text={module.description} />
                    </div>
                </div>
                <div className="yoga-hero-image">
                    <img src={module.image_url} alt={module.name} />
                </div>
            </section>

            <section className="yoga-benefits">
                <div className="wrap">
                    <div className="section-head">
                        <span className="eyebrow">Why practice</span>
                        <h2>Benefits</h2>
                    </div>
                    <ul className="benefit-grid">
                        {module.benefits.split('\n').filter(Boolean).map((line, index) => (
                            <li key={index}>
                                <span className="benefit-index">{String(index + 1).padStart(2, '0')}</span>
                                {line}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {module.video && (
                <section className="wrap yoga-video">
                    <div className="video-container">
                        <iframe
                            src={module.video}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            title={`${module.name} video`}
                        ></iframe>
                    </div>
                </section>
            )}
        </article>
    );
};

export default Yoga;

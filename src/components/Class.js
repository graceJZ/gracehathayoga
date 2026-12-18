import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ClassFacts from './ClassFacts';
import TextLines from './TextLines';
import Divider from './Divider';
import './Detail.css';

const Class = () => {
    const [classInfo, setClassInfo] = useState(undefined);
    const { class_id } = useParams();
    const registerLink = `/#/register/${class_id}`;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/class.json');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setClassInfo(data.find(cls => cls.class_id === class_id) || null);
            } catch (error) {
                console.error('Error fetching class:', error);
                setClassInfo(null);
            }
        };

        fetchData();
    }, [class_id]);

    if (classInfo === undefined) {
        return <div className="page-state">Loading…</div>;
    }
    if (classInfo === null) {
        return <div className="page-state">We couldn't find that class.</div>;
    }

    const { yoga_id, name, start_date, description, guidelines, prerequisites, video } = classInfo;
    const DateHeader = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(start_date));
    const ReadMoreLink = `/#/yoga/${yoga_id}`;

    return (
        <article className="yoga-class">
            <header className="page-header">
                <span className="eyebrow">{DateHeader}</span>
                <h1>{name}</h1>
            </header>

            <div className="detail-grid wrap">
                <div className="detail-main prose">
                    <h2>About this class</h2>
                    <TextLines text={description} />
                    <div className="detail-links">
                        {video && <a className="link-arrow" href={video} target="_blank" rel="noopener noreferrer">Watch video</a>}
                        <a className="link-arrow" href={ReadMoreLink}>About the practice</a>
                    </div>

                    <Divider />
                    <h2>Guidelines</h2>
                    <TextLines text={guidelines} />

                    {prerequisites && (
                        <>
                            <h2>Prerequisites</h2>
                            <TextLines text={prerequisites} />
                        </>
                    )}
                </div>

                <aside className="detail-card">
                    <span className="eyebrow">Class details</span>
                    <ClassFacts classInfo={classInfo} />
                    <a className="btn btn-sun" href={registerLink}>Register</a>
                </aside>
            </div>
        </article>
    );
};

export default Class;

"use client";

import React, { useEffect } from 'react';

const ResumePage: React.FC = () => {

    useEffect(() => {
        // A static PDF, not a Next.js page, so the router can't navigate to it.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.href = '/aj_futo_resume.pdf';
    }, []);

    return null; // or you can render a loading spinner or a message
};

export default ResumePage;
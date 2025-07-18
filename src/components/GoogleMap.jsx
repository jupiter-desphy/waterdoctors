import React from 'react'

export default function GoogleMap({ width, height }) {
    let wth = width;
    let hgt = height;
    return (
        <iframe title='google map' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2796.50454877045!2d-122.618652123724!3d45.499920971074694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5495a16d58ac67dd%3A0x6dc9bc21fd8fa461!2sLightning%20Mobile%20Car%20Detailing!5e0!3m2!1sen!2sus!4v1752002232890!5m2!1sen!2sus"
            width={wth} height={hgt}
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            aria-hidden="false"
            tabIndex={'0'}>

        </iframe>
    )
}

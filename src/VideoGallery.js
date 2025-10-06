import React from 'react';

function VideoGallery() {
  const containerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    padding: '20px',
  };

  const videoStyle = {
    backgroundColor: 'white',
    borderRadius: '5px',
    boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
    margin: '10px',
    padding: '10px',
    width: 'calc(33.333% - 40px)',
    boxSizing: 'border-box',
    textAlign: 'center',
  };

  const iframeStyle = {
    width: '100%',
    height: '200px',
    borderRadius: '5px',
  };

  const h3Style = {
    marginTop: '10px',
    color: '#333',
  };

  const headerStyle = {
    backgroundColor: '#333',
    color: 'white',
    padding: '10px 20px',
    textAlign: 'center',
  };

  const navStyle = {
    backgroundColor: '#444',
    color: 'white',
    padding: '15px',
    textAlign: 'center',
  };

  const navLinkStyle = {
    color: 'white',
    margin: '0 15px',
    textDecoration: 'none',
  };

  return (
    <div>
      <header style={headerStyle}>
        <h1>Welcome to the Video Gallery</h1>
      </header>
      <nav style={navStyle}>
        <a href="#" style={navLinkStyle}>Home</a>
        <a href="#" style={navLinkStyle}>Videos</a>
        <a href="#" style={navLinkStyle}>About</a>
        <a href="#" style={navLinkStyle}>Contact</a>
      </nav>

      <div style={containerStyle}>
        <div style={videoStyle}>
          <iframe
           src="https://www.youtube.com/embed/9-8rlhcbRxk" 
            // src="yvideo1.mp4"
            title="BENIFITS OF YOGA"
            style={iframeStyle}
            allowFullScreen
          ></iframe>
          <h3 style={h3Style}>"THE MENTAL BENEFITS OF YOGA"</h3>
        </div>
        <div style={videoStyle}>
          <iframe
            src="https://www.youtube.com/embed/Pzaai8azbqA"
            title="Top 10 Travel Destinations"
            style={iframeStyle}
            allowFullScreen
          ></iframe>
          <h3 style={h3Style}>"THE ORIGIN OF YOGA"</h3>
        </div>
        <div style={videoStyle}>
          <iframe
            src="https://www.youtube.com/embed/zEAd2z1knwc"
            title="The Art of Baking a Cake"
            style={iframeStyle}
            allowFullScreen
          ></iframe>
          <h3 style={h3Style}>"THE TRUE PURPOSE OF YOGA</h3>
        </div>
        <div style={videoStyle}>
          <iframe
            src="https://www.youtube.com/embed/vJMkdtNqJjs"
            title="Beginner's Guide to Yoga"
            style={iframeStyle}
            allowFullScreen
          ></iframe>
          <h3 style={h3Style}>IMPORTANCE OF YOGA</h3>
        </div>
        <div style={videoStyle}>
          <iframe
            src="https://www.youtube.com/embed/t1KbNKnciVs"
            title="gfjulkg"
            style={iframeStyle}
            allowFullScreen
          ></iframe>
          <h3 style={h3Style}>13 BENEFITS OF YOGA</h3>
        </div>
        <div style={videoStyle}>
          <iframe
            src="https://www.youtube.com/embed/WwNRXLKoKqY"
            title="How to Create Stunning Photographs"
            style={iframeStyle}
            allowFullScreen
          ></iframe>
          <h3 style={h3Style}>SCIENCE OF YOGA</h3>
        </div>
      </div>
    </div>
  );
}

export default VideoGallery; 
import './style.css';

const playBtn = document.getElementById('playBtn');
const videoPlayer = document.getElementById('videoPlayer');

playBtn.addEventListener('click', () => {
    videoPlayer.classList.add('show');
    videoPlayer.play();
    videoPlayer.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

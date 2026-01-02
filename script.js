// Hero Background: Realistic Office + City Skyline + Particles + Network Lines
const canvas = document.getElementById("hero-bg");
const ctx = canvas.getContext("2d");

// Load real office image with city skyline background
let bgImage = new Image();
bgImage.src = 'office_skyline.jpg'; // vendos ketu emrin e fotos qe shkarkove

function resizeCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Create particles
const particles = [];
const particleCount = 120;
for(let i=0; i<particleCount; i++){
  particles.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    r: Math.random()*2+1,
    dx: (Math.random()-0.5)*1.5,
    dy: (Math.random()-0.5)*1.5
  });
}

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  // Draw the office background photo
  ctx.drawImage(bgImage, 0, 0, canvas.width, canvas.height);

  // Draw particles
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(0,255,255,0.6)';
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;
    if(p.x > canvas.width || p.x < 0) p.dx *= -1;
    if(p.y > canvas.height || p.y < 0) p.dy *= -1;
  });

  // Draw network lines
  for(let i=0; i<particles.length; i++){
    for(let j=i+1; j<particles.length; j++){
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if(dist < 120){
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(0,255,255,' + (1 - dist/120) + ')';
        ctx.lineWidth = 1;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animate);
}

// Start animation when image loads
bgImage.onload = animate;

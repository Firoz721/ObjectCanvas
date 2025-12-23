import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';

declare var bootstrap: any;

@Component({
  standalone: true,
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
  imports: []
})
export class Home implements AfterViewInit {

  @ViewChild('carouselRef') carouselElement!: ElementRef;

  heroData = [
  {
    title: "Innovative <span>Software Solutions</span> for Your Business Growth",
    text: "We build high-performance software, websites, mobile apps and digital solutions that help businesses grow faster and smarter.",
    btn1: "Explore Services",
    btn2: "Contact Us",
    bg: "#0d6efd"    // BLUE
  },
  {
    title: "Smart <span>Digital Experiences</span> for Modern Brands",
    text: "Transform your ideas into powerful digital products with our expert design & development team.",
    btn1: "View Portfolio",
    btn2: "Hire Us",
    bg: "#6f42c1"    // PURPLE
  },
  {
    title: "Software Consulting <span>and Development</span>",
    text: "We create scalable, secure and innovative platforms tailored to your business goals.",
    btn1: "Start a Project",
    btn2: "Get Consultation",
    bg: "#20c997"    // GREEN
  }
];


  ngAfterViewInit(): void {
    const carouselEl = this.carouselElement?.nativeElement;
    if (!carouselEl) return;

    const carousel = new bootstrap.Carousel(carouselEl);

    carouselEl.addEventListener('slid.bs.carousel', (event: any) => {
      const index = event.to;

      const titleEl = document.getElementById("hero-title");
      const textEl = document.getElementById("hero-text");
      const btn1El = document.getElementById("hero-btn1");
      const btn2El = document.getElementById("hero-btn2");
      const contentEl = document.querySelector(".hero-content") as HTMLElement;

      if (titleEl) titleEl.innerHTML = this.heroData[index].title;
      if (textEl) textEl.innerHTML = this.heroData[index].text;
      if (btn1El) btn1El.innerHTML = this.heroData[index].btn1;
      if (btn2El) btn2El.innerHTML = this.heroData[index].btn2;

      if (contentEl) {
        contentEl.classList.remove("fadeIn");
        void contentEl.offsetWidth;
        contentEl.classList.add("fadeIn");
      }
    });
  }
}




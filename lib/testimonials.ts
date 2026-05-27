export interface Testimonial {
  name: string;
  quote: string;
  location: string;
  stars: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Rental property owner",
    quote:
      "We've had David cleaning the carpets in our two rental properties here in Philadelphia for a while now, and we honestly wouldn't trust anyone else with the job. His prices are very fair, and you can tell he really cares about making carpets look their best.",
    location: "Philadelphia",
    stars: 5,
  },
  {
    name: "Tanner customer",
    quote:
      "Tanner took extra care with my carpets, giving them a deep clean that brought back their original color and softness. He also did an amazing job refreshing a few area rugs I thought were beyond saving.",
    location: "Philadelphia",
    stars: 5,
  },
  {
    name: "David customer",
    quote:
      "David and his co-worker arrived right on time and did an amazing job. They worked carefully and cleaned some tough stains from one area of my carpet, making it look so much better. David even showed me that there were some metal shavings under my reclining sofa, which I didn't know about.",
    location: "Philadelphia",
    stars: 5,
  },
  {
    name: "Home seller",
    quote:
      "When we were preparing to sell our home, our realtor suggested using Eli Carpet & Upholstery Cleaning for the carpets. Grant was very accommodating with our tight schedule and made the whole process simple and stress-free. They arrived exactly when promised and stuck to the original price.",
    location: "Philadelphia",
    stars: 5,
  },
  {
    name: "Apartment customer",
    quote:
      "Eli Carpet & Upholstery Cleaning did a fantastic job cleaning the carpet in our one-bedroom apartment. After calling around for quotes, they gave us the best price by far. Grant was able to offer us quick service, with availability as soon as the next day.",
    location: "Philadelphia",
    stars: 5,
  },
];

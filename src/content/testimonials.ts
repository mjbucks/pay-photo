export type TestimonialCategory = 'wedding' | 'couple' | 'senior' | 'proposal' | 'college grad'

export interface Testimonial {
  category: TestimonialCategory
  quote: string
}

// Pairs of client reviews for the "kind words" carousel shown at the bottom of every page, swiped
// between with the prev/next arrows. Both reviews in a pair share a shoot type; a type can have
// more than one pair.
export const testimonialPairs: [Testimonial, Testimonial][] = [
  [
    {
      category: 'wedding',
      quote:
        "Having you as our photographer was genuinely one of the best decisions I made for our wedding. It was also one of the easiest decisions. I knew you would do a good job, but you did so much more you were phenomenal. I sent you a few inspo pics and you gave me back our gallery of more than Pinterest worthy photos. You gave us a gallery of of photos that told the story of our wedding day and our love for each other in such a clear and beautiful way. Grandma couldn't be there for the wedding day but said she felt like she was there after seeing the photos. These photos will help our memories last a lifetime and then some. On top of that, having our photos taken was a great experience. During the private session you did such a good job guiding us that it felt easy. Normally I feel so drained after photos, but it was the opposite I felt confident that we got great photos because of your professionalism, and the whole time we were all giggling which made the experience feel natural and like we were just hanging out. And when photographing us getting ready, the ceremony, and the reception you got so many good photos that I didn't even know you took because you just blended right in. That gave us some stunning candid photos. I'm already trying to find reasons to need another photo shoot so I have a good excuse to book you again! A 10/10 experience in every single way.",
    },
    {
      category: 'wedding',
      quote:
        "Working with Payton was the most perfect experience! So professional, but also felt like just hanging out with a friend taking pictures! She was super prompt on sending sneak peaks and did overall an absolutely incredible job! We got so many comments about how great our engagement and wedding photos turned out and we can't stop looking at them! She made sure all of the shots we wanted were included, but also set us up with so many more we didn't know we were going to love so much! She collected inspiration info from us and totally matched the vibes we were looking for and more! Could not recommend Payton more!",
    },
  ],
  [
    {
      category: 'couple',
      quote:
        "Payton was amazing! She made my boyfriend and I feel so comfortable during our first professional photography experience and made the session so fun. She chose the perfect location and brought my vision to life through the posing, lighting, and editing. We absolutely love how our photos turned out and couldn't recommend her enough! 🤍",
    },
    {
      category: 'couple',
      quote:
        "I absolutely loved having you as my photographer! My boyfriend and I aren't very creative with posing in photos, but you came prepared with a ton of natural and romantic poses to try. You were so encouraging, and made the photo session so fun and enjoyable. When we received our gallery, I could not believe that you had captured us so beautifully. The photos looked like movie shots, and I literally wanted to put them all over my walls. I was so obsessed! You were so professional and efficient in the booking process, but also felt very approachable. I told my boyfriend to try and book you when he proposes because the photos were THAT good! I would definitely recommend you as a photographer to other couples who want gorgeous pictures, and an uplifting session.",
    },
  ],
  [
    {
      category: 'senior',
      quote:
        'I loved getting my pictures with you! You knew just the right places to go and were so kind in the process. I was nervous about my posing but you knew just how to position me. The editing was exactly what I was picturing and matched my reference photos. Lovely experience',
    },
    {
      category: 'senior',
      quote:
        "I had the best time getting my senior pictures done with Payton! She made everything feel so easy and comfortable, and I never felt awkward even though I'm definitely not a model lol. She had so many cute ideas for poses and locations, and the pictures turned out SO good. I'm obsessed with how natural they look and I feel like she captured me perfectly. I would 100% recommend her to anyone!",
    },
  ],
  [
    {
      category: 'proposal',
      quote:
        "Payton has been my photographer for big milestones. She photographed my partner and I's first couple photos, my college graduation, and recently our engagement! The photoshoots are a fun and memorable experience. After receiving the galleries, you can tell she takes the time to fully encapsulate the moment! I highly recommend Payton as a photographer and I look forward to having her capture more memories in the future!",
    },
    {
      category: 'proposal',
      quote:
        "I can't even begin to explain how lucky I was that my Fiancé found/chose Payton for our engagement pics. She captured the most joyful moment of my life and didn't leave ANYTHING out. All the candids, hugs, kisses, laughs and cries. I literally received sneak peeks (there was like 40 sneak peeks lol) THE NEXT DAY! And then the rest of the album after the weekend. I absolutely would recommend her to anyone! It felt like she knew exactly what I would want without ever even spoken to me yet!! I was absolutely in love with our engagement photos and would do anything to look at them for the first time again!!",
    },
  ],
  [
    {
      category: 'college grad',
      quote:
        'I am obsessed with the way the photos turned out!! I felt super comfortable with Payton as she would adjust my poses to make sure I looked the best version of myself possible. Her prices are very affordable considering the quality of the photos and how she edits them in different ways so you are sure to find one you love!',
    },
    {
      category: 'college grad',
      quote:
        'I had such an amazing experience working with Payton. She made the whole shoot so much fun and I felt so comfortable, and I never felt awkward. I absolutely LOVED how my photos turned out and am so glad I chose her. I would 100% recommend her to anyone looking for a photographer.',
    },
  ],
  [
    {
      category: 'couple',
      quote:
        'She captured the exact vibe we were going for! Was so helpful during the whole process and was so fast. I was so excited to see our whole gallery and she was just as excited for us.',
    },
    {
      category: 'couple',
      quote:
        'Payton did our engagement pictures and we had absolutely the best time!! She was so sweet right off the bat and made us feel so comfortable. She responds so quickly and answers all the questions I have. We talked about a vision going in and she executed it perfectly. Our gallery was picture perfect and I was so excited to share with family and friends. I can not wait for her to do our wedding as well. I would highly reccomend Payton to anyone. You can tell she puts a lot of thought, time and energy into every gallery she delivers.',
    },
  ],
]

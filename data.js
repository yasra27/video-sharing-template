// Video Data - Add more videos by copying the object structure
const videosData = [
    {
        id: 1,
        title: "Epic Dance Battle in the Streets",
        thumbnail: "https://picsum.photos/seed/vid1/400/225",
        duration: "3:45",
        views: 2400000,
        uploadDate: "2024-12-20",
        category: "dance",
        description: "Watch this incredible street dance battle between two talented performers. Amazing moves and energy!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 2,
        title: "Hilarious Cat vs Cucumber Compilation",
        thumbnail: "https://picsum.photos/seed/vid2/400/225",
        duration: "5:12",
        views: 8900000,
        uploadDate: "2024-12-18",
        category: "animal",
        description: "The funniest cat reactions to cucumbers you'll ever see. These cats are absolutely hilarious!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 3,
        title: "Insane Prank Gone Wrong",
        thumbnail: "https://picsum.photos/seed/vid3/400/225",
        duration: "2:30",
        views: 1500000,
        uploadDate: "2024-12-22",
        category: "prank",
        description: "This prank was supposed to be funny but things took an unexpected turn. Must watch!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 4,
        title: "Viral TikTok Dance Challenge 2024",
        thumbnail: "https://picsum.photos/seed/vid4/400/225",
        duration: "0:45",
        views: 15000000,
        uploadDate: "2024-12-21",
        category: "trending",
        description: "The latest viral dance challenge taking over TikTok. Learn the moves!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 5,
        title: "Dog Fails Compilation 2024",
        thumbnail: "https://picsum.photos/seed/vid5/400/225",
        duration: "8:20",
        views: 3200000,
        uploadDate: "2024-12-15",
        category: "animal",
        description: "The funniest dog fails of the year. These good boys tried their best!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 6,
        title: "Professional Breakdancer Shows Insane Moves",
        thumbnail: "https://picsum.photos/seed/vid6/400/225",
        duration: "4:15",
        views: 980000,
        uploadDate: "2024-12-19",
        category: "dance",
        description: "World champion breakdancer performs jaw-dropping moves you won't believe.",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 7,
        title: "Scary Prank in Haunted House",
        thumbnail: "https://picsum.photos/seed/vid7/400/225",
        duration: "6:30",
        views: 4500000,
        uploadDate: "2024-12-10",
        category: "prank",
        description: "We pranked our friends in a haunted house and their reactions were priceless!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 8,
        title: "Most Viewed Video This Week",
        thumbnail: "https://picsum.photos/seed/vid8/400/225",
        duration: "1:20",
        views: 25000000,
        uploadDate: "2024-12-23",
        category: "trending",
        description: "This video broke the internet! Find out why everyone is talking about it.",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 9,
        title: "Parrot Singing Pop Songs",
        thumbnail: "https://picsum.photos/seed/vid9/400/225",
        duration: "3:00",
        views: 6700000,
        uploadDate: "2024-12-14",
        category: "animal",
        description: "This talented parrot can sing your favorite pop songs. Absolutely amazing!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 10,
        title: "Street Dance Crew Performance",
        thumbnail: "https://picsum.photos/seed/vid10/400/225",
        duration: "5:45",
        views: 1800000,
        uploadDate: "2024-12-17",
        category: "dance",
        description: "Amazing synchronized dance performance by a street dance crew.",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 11,
        title: "Water Balloon Prank on Strangers",
        thumbnail: "https://picsum.photos/seed/vid11/400/225",
        duration: "4:00",
        views: 2100000,
        uploadDate: "2024-12-12",
        category: "prank",
        description: "We threw water balloons at random strangers. Their reactions are hilarious!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 12,
        title: "Breaking News: Internet Sensation",
        thumbnail: "https://picsum.photos/seed/vid12/400/225",
        duration: "2:15",
        views: 18000000,
        uploadDate: "2024-12-24",
        category: "trending",
        description: "The latest internet sensation that everyone needs to see right now!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 13,
        title: "Baby Elephant Playing in Water",
        thumbnail: "https://picsum.photos/seed/vid13/400/225",
        duration: "2:45",
        views: 9500000,
        uploadDate: "2024-12-11",
        category: "animal",
        description: "The cutest baby elephant having the time of its life playing in water.",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 14,
        title: "Hip Hop Dance Tutorial for Beginners",
        thumbnail: "https://picsum.photos/seed/vid14/400/225",
        duration: "12:30",
        views: 750000,
        uploadDate: "2024-12-08",
        category: "dance",
        description: "Learn basic hip hop dance moves with this easy-to-follow tutorial.",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 15,
        title: "Epic Scare Prank Compilation",
        thumbnail: "https://picsum.photos/seed/vid15/400/225",
        duration: "7:15",
        views: 5600000,
        uploadDate: "2024-12-09",
        category: "prank",
        description: "The best scare pranks of the month. Try not to laugh!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 16,
        title: "Viral Challenge Everyone Is Doing",
        thumbnail: "https://picsum.photos/seed/vid16/400/225",
        duration: "0:58",
        views: 32000000,
        uploadDate: "2024-12-22",
        category: "trending",
        description: "The challenge that's taking over social media. Can you do it?",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 17,
        title: "Funny Raccoon Stealing Food",
        thumbnail: "https://picsum.photos/seed/vid17/400/225",
        duration: "1:30",
        views: 4200000,
        uploadDate: "2024-12-13",
        category: "animal",
        description: "This sneaky raccoon got caught stealing food and its reaction is priceless!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 18,
        title: "Flash Mob Dance at Mall",
        thumbnail: "https://picsum.photos/seed/vid18/400/225",
        duration: "6:00",
        views: 2800000,
        uploadDate: "2024-12-16",
        category: "dance",
        description: "Surprise flash mob dance at a shopping mall. The crowd went wild!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 19,
        title: "Invisible Rope Prank",
        thumbnail: "https://picsum.photos/seed/vid19/400/225",
        duration: "3:30",
        views: 7800000,
        uploadDate: "2024-12-07",
        category: "prank",
        description: "Classic invisible rope prank that never gets old. Watch their reactions!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 20,
        title: "Today's Most Shared Video",
        thumbnail: "https://picsum.photos/seed/vid20/400/225",
        duration: "1:45",
        views: 12000000,
        uploadDate: "2024-12-24",
        category: "trending",
        description: "The most shared video today. You won't believe what happens!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 21,
        title: "Goat Yelling Like Human",
        thumbnail: "https://picsum.photos/seed/vid21/400/225",
        duration: "0:35",
        views: 28000000,
        uploadDate: "2024-12-05",
        category: "animal",
        description: "This goat sounds exactly like a human screaming. Absolutely hilarious!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 22,
        title: "K-Pop Dance Cover",
        thumbnail: "https://picsum.photos/seed/vid22/400/225",
        duration: "4:30",
        views: 3400000,
        uploadDate: "2024-12-06",
        category: "dance",
        description: "Amazing K-Pop dance cover by talented dancers. Spot-on choreography!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 23,
        title: "Fake Spider Prank",
        thumbnail: "https://picsum.photos/seed/vid23/400/225",
        duration: "5:00",
        views: 6100000,
        uploadDate: "2024-12-04",
        category: "prank",
        description: "We put a fake spider in unexpected places. The screams are real!",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        id: 24,
        title: "What Everyone Is Talking About",
        thumbnail: "https://picsum.photos/seed/vid24/400/225",
        duration: "2:00",
        views: 45000000,
        uploadDate: "2024-12-23",
        category: "trending",
        description: "The video that's dominating every social media platform right now.",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    }
];

// Helper function to format view count
function formatViews(views) {
    if (views >= 1000000) {
        return (views / 1000000).toFixed(1) + 'M';
    } else if (views >= 1000) {
        return (views / 1000).toFixed(1) + 'K';
    }
    return views.toString();
}

// Helper function to format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return diffDays + ' days ago';
    if (diffDays < 30) return Math.floor(diffDays / 7) + ' weeks ago';
    if (diffDays < 365) return Math.floor(diffDays / 30) + ' months ago';
    return Math.floor(diffDays / 365) + ' years ago';
}

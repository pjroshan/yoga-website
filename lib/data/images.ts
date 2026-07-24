/**
 * Sample photography from Unsplash (https://unsplash.com) for demo content.
 * Replace with owned studio photos before production launch.
 */

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const photos = {
  hero: u("photo-1544367567-0f2fcb009e0b", 1920),
  about: "/images/dr-harsha-mohan-portrait.jpg",
  logo: "/images/logo.jpg",
  map: u("photo-1524661135-423995f22d0b", 1200),
  og: u("photo-1506126613408-eca07ce68773", 1200),

  services: {
    therapeutic: u("photo-1575052814086-f385e2e2ad1b"),
    online: u("photo-1593811167562-9cef47bfc4d7"),
    meditation: u("photo-1506126613408-eca07ce68773"),
    ayurveda: u("photo-1512290923902-8a9f81dc236c"),
    sound: u("photo-1511379938547-c1f69419868d"),
    reiki: u("photo-1545205597-3d9d02c29597"),
    face: u("photo-1515377905703-c4788e51af15"),
    prenatal: u("photo-1555252333-9f8e92e65df9"),
    postnatal: u("photo-1476703993599-0035a21b17a9"),
    kids: u("photo-1503454537195-1dcabb73ffb9"),
    weight: u("photo-1518611012118-696072aa579a"),
    lifestyle: u("photo-1545205597-3d9d02c29597"),
  },

  conditions: {
    back: u("photo-1544367567-0f2fcb009e0b", 800),
    neck: u("photo-1552196563-55cd4e45efb3", 800),
    pcos: u("photo-1518611012118-696072aa579a", 800),
    hormonal: u("photo-1515377905703-c4788e51af15", 800),
    diabetes: u("photo-1490645935967-10de6ba17061", 800),
    obesity: u("photo-1571019614242-c5c5dee9f50b", 800),
    stress: u("photo-1506126613408-eca07ce68773", 800),
    anxiety: u("photo-1499209974431-9dddcece7f88", 800),
    sleep: u("photo-1520206183501-b80df61043c2", 800),
    joint: u("photo-1575052814086-f385e2e2ad1b", 800),
    digestive: u("photo-1512621776951-a57141f2eefd", 800),
    womens: u("photo-1515377905703-c4788e51af15", 800),
  },

  gallery: {
    yoga1: u("photo-1544367567-0f2fcb009e0b", 900),
    meditation1: u("photo-1506126613408-eca07ce68773", 900),
    sound1: u("photo-1511379938547-c1f69419868d", 1100),
    event1: u("photo-1545205597-3d9d02c29597", 900),
    food1: u("photo-1512621776951-a57141f2eefd", 900),
    nature1: u("photo-1506905925346-21bda4d32df4", 1100),
    yoga2: u("photo-1575052814086-f385e2e2ad1b", 900),
    meditation2: u("photo-1499209974431-9dddcece7f88", 900),
    sound2: u("photo-1470225620780-dba8ba36b745", 900),
    event2: u("photo-1518611012118-696072aa579a", 1100),
    food2: u("photo-1556679343-c7306c1976bc", 900),
    nature2: u("photo-1469474968028-56623f02e42e", 900),
  },

  blog: {
    yoga: u("photo-1575052814086-f385e2e2ad1b"),
    ayurveda: u("photo-1512290923902-8a9f81dc236c"),
    nutrition: u("photo-1490645935967-10de6ba17061"),
    recipes: u("photo-1556679343-c7306c1976bc"),
    meditation: u("photo-1506126613408-eca07ce68773"),
    lifestyle: u("photo-1545205597-3d9d02c29597"),
  },
} as const;

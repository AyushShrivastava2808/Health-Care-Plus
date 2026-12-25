export const areaDetails = {
  general: {
    label: "General",
    description: "Symptoms that affect your overall wellbeing.",
  },
  head_and_neuro: {
    label: "Head and nerves",
    description: "Head, vision, balance and neurological symptoms.",
  },
  chest_and_breathing: {
    label: "Chest and breathing",
    description: "Breathing, chest, cough and respiratory symptoms.",
  },
  digestive: {
    label: "Digestive",
    description: "Stomach, digestion, appetite and bowel symptoms.",
  },
  urinary: {
    label: "Urinary",
    description: "Urination, bladder and urinary symptoms.",
  },
  skin: {
    label: "Skin",
    description: "Rash, irritation, nails and skin changes.",
  },
  muscles_and_joints: {
    label: "Muscles and joints",
    description: "Pain, stiffness and movement symptoms.",
  },
  other: {
    label: "Other",
    description: "Additional symptoms not grouped by body region.",
  },
};

export const bodyShapes = {
  general: [
    {
      tag: "path",
      attrs: {
        d: "M120 15C99 15 84 31 84 55C84 75 96 90 108 96L94 103C84 110 75 122 70 138L45 219C42 233 50 241 61 242C70 243 77 235 80 224L98 151L91 229C91 248 102 262 120 266C138 262 149 248 149 229L142 151L160 224C163 235 170 243 179 242C190 241 198 233 195 219L170 138C165 122 156 110 146 103L132 96C144 90 156 75 156 55C156 31 141 15 120 15Z",
        fill: "none",
      },
    },
  ],
  head_and_neuro: [
    {
      tag: "path",
      attrs: {
        d: "M120 25C103 25 92 37 92 55C92 72 103 84 120 84C137 84 148 72 148 55C148 37 137 25 120 25Z",
      },
    },
  ],
  chest_and_breathing: [
    {
      tag: "path",
      attrs: {
        d: "M94 98C104 92 111 93 120 98C129 93 136 92 146 98L151 145L146 184C137 194 129 199 120 199C111 199 103 194 94 184L89 145Z",
      },
    },
  ],
  digestive: [
    {
      tag: "path",
      attrs: {
        d: "M94 184C103 194 111 199 120 199C129 199 137 194 146 184L147 227C139 237 129 242 120 242C111 242 101 237 93 227Z",
      },
    },
  ],
  urinary: [
    {
      tag: "path",
      attrs: {
        d: "M94 224C103 230 111 233 120 233C129 233 137 230 146 224L151 256C146 272 137 282 120 282C103 282 94 272 89 256Z",
      },
    },
  ],
  skin: [
    {
      tag: "path",
      attrs: {
        d: "M93 104C80 108 70 116 65 130L48 211C46 222 52 229 61 230C70 231 76 225 78 215L95 145Z",
      },
    },
    {
      tag: "path",
      attrs: {
        d: "M147 104C160 108 170 116 175 130L192 211C194 222 188 229 179 230C170 231 164 225 162 215L145 145Z",
      },
    },
  ],
  muscles_and_joints: [
    {
      tag: "path",
      attrs: {
        d: "M91 270C102 278 111 281 120 281L99 340L103 446C104 458 111 464 120 464L120 281Z",
      },
    },
    {
      tag: "path",
      attrs: {
        d: "M120 281C129 281 138 278 149 270L141 340L137 446C136 458 129 464 120 464L120 281Z",
      },
    },
  ],
};

export const emergencySymptoms = new Set([
  "chest_pain",
  "breathlessness",
  "weakness_of_one_body_side",
  "altered_sensorium",
  "coma",
  "stomach_bleeding",
]);

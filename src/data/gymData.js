// ============================================================
// HARDCODED GYM DATA — Exercises, Workouts, Diet, Nutrition
// ============================================================

import { faDumbbell, faArrowUp, faCircleNotch, faArrowDown, faMountain, faPersonHiking, faArrowsLeftRight, faArrowsAltV, faHandPaper, faFeather, faLocationCrosshairs, faPersonRunning, faChartLine, faSquare, faBrain, faRing, faWaveSquare, faDragon, faTornado } from '@fortawesome/free-solid-svg-icons';

export const EXERCISES = [
  // CHEST
  { id: 'e1', name: 'Barbell Bench Press', muscle: 'Chest', equipment: 'Barbell', level: 'Intermediate', sets: 4, reps: '8-10', rest: '90s', calories: 120, faIcon: faDumbbell, color: '#c8f135', desc: 'Lie flat on bench, grip barbell shoulder-width apart, lower to chest, press up explosively.' },
  { id: 'e2', name: 'Incline Dumbbell Press', muscle: 'Chest', equipment: 'Dumbbell', level: 'Beginner', sets: 3, reps: '10-12', rest: '60s', calories: 95, faIcon: faArrowUp, color: '#ff7b35', desc: 'Set bench to 30-45°, press dumbbells from shoulder level upward, squeeze at top.' },
  { id: 'e3', name: 'Cable Fly', muscle: 'Chest', equipment: 'Cable', level: 'Beginner', sets: 3, reps: '12-15', rest: '60s', calories: 80, faIcon: faCircleNotch, color: '#ff3d3d', desc: 'Stand between cables, bring handles together in front of chest in arc motion.' },
  { id: 'e4', name: 'Weighted Dips', muscle: 'Chest', equipment: 'Bodyweight', level: 'Advanced', sets: 4, reps: '6-8', rest: '120s', calories: 110, faIcon: faArrowDown, color: '#a78bfa', desc: 'Lean forward on dip bars, lower until shoulders below elbows, push back up.' },

  // BACK
  { id: 'e5', name: 'Deadlift', muscle: 'Back', equipment: 'Barbell', level: 'Advanced', sets: 4, reps: '5-6', rest: '180s', calories: 180, faIcon: faMountain, color: '#38bdf8', desc: 'Hinge at hips, grip bar outside legs, drive through heels, lockout at top.' },
  { id: 'e6', name: 'Pull-Ups', muscle: 'Back', equipment: 'Bodyweight', level: 'Intermediate', sets: 4, reps: '8-10', rest: '90s', calories: 100, faIcon: faPersonHiking, color: '#06b6d4', desc: 'Hang from bar, pull chest to bar engaging lats, lower with control.' },
  { id: 'e7', name: 'Bent-Over Row', muscle: 'Back', equipment: 'Barbell', level: 'Intermediate', sets: 4, reps: '8-10', rest: '90s', calories: 130, faIcon: faPersonHiking, color: '#0891b2', desc: 'Hinge forward 45°, pull bar to lower chest, retract shoulder blades.' },
  { id: 'e8', name: 'Lat Pulldown', muscle: 'Back', equipment: 'Cable', level: 'Beginner', sets: 3, reps: '10-12', rest: '60s', calories: 90, faIcon: faArrowsAltV, color: '#06b6d4', desc: 'Grip wide bar overhead, pull to upper chest focusing on lat engagement.' },

  // SHOULDERS
  { id: 'e9', name: 'Overhead Press', muscle: 'Shoulders', equipment: 'Barbell', level: 'Intermediate', sets: 4, reps: '8-10', rest: '90s', calories: 115, faIcon: faHandPaper, color: '#8b5cf6', desc: 'Stand or sit, press barbell from shoulders to overhead, control descent.' },
  { id: 'e10', name: 'Lateral Raises', muscle: 'Shoulders', equipment: 'Dumbbell', level: 'Beginner', sets: 3, reps: '15-20', rest: '45s', calories: 60, faIcon: faFeather, color: '#a78bfa', desc: 'Slight bend in elbows, raise dumbbells to shoulder height, slow descent.' },
  { id: 'e11', name: 'Face Pulls', muscle: 'Shoulders', equipment: 'Cable', level: 'Beginner', sets: 3, reps: '15-20', rest: '45s', calories: 55, faIcon: faLocationCrosshairs, color: '#c084fc', desc: 'Pull rope to face height, elbows flared out, focus on rear delts.' },

  // LEGS
  { id: 'e12', name: 'Barbell Squat', muscle: 'Legs', equipment: 'Barbell', level: 'Advanced', sets: 4, reps: '8-10', rest: '120s', calories: 200, faIcon: faMountain, color: '#ec4899', desc: 'Bar on traps, squat below parallel, drive knees out, explode up.' },
  { id: 'e13', name: 'Romanian Deadlift', muscle: 'Legs', equipment: 'Barbell', level: 'Intermediate', sets: 3, reps: '10-12', rest: '90s', calories: 145, faIcon: faChartLine, color: '#f472b6', desc: 'Push hips back, lower bar along legs, feel hamstring stretch, drive hips forward.' },
  { id: 'e14', name: 'Leg Press', muscle: 'Legs', equipment: 'Machine', level: 'Beginner', sets: 4, reps: '12-15', rest: '90s', calories: 120, faIcon: faSquare, color: '#fb7185', desc: 'Feet shoulder-width on platform, lower to 90°, press through heels.' },
  { id: 'e15', name: 'Bulgarian Split Squat', muscle: 'Legs', equipment: 'Dumbbell', level: 'Intermediate', sets: 3, reps: '10-12', rest: '90s', calories: 130, faIcon: faPersonRunning, color: '#f87171', desc: 'Rear foot elevated, front foot forward, lower into lunge, drive up.' },

  // ARMS
  { id: 'e16', name: 'Barbell Curl', muscle: 'Arms', equipment: 'Barbell', level: 'Beginner', sets: 3, reps: '10-12', rest: '60s', calories: 70, faIcon: faDumbbell, color: '#fbbf24', desc: 'Elbows fixed at sides, curl bar to shoulders, slow negative.' },
  { id: 'e17', name: 'Skull Crushers', muscle: 'Arms', equipment: 'Barbell', level: 'Intermediate', sets: 3, reps: '10-12', rest: '60s', calories: 75, faIcon: faBrain, color: '#fcd34d', desc: 'Lie flat, lower bar to forehead bending elbows, extend back up.' },
  { id: 'e18', name: 'Hammer Curls', muscle: 'Arms', equipment: 'Dumbbell', level: 'Beginner', sets: 3, reps: '12-15', rest: '45s', calories: 65, faIcon: faRing, color: '#fde047', desc: 'Neutral grip, curl dumbbells simultaneously, targets brachialis.' },

  // CORE
  { id: 'e19', name: 'Plank', muscle: 'Core', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: '60s hold', rest: '45s', calories: 50, faIcon: faWaveSquare, color: '#34d399', desc: 'Forearms on ground, body straight, brace core, breathe steadily.' },
  { id: 'e20', name: 'Cable Crunch', muscle: 'Core', equipment: 'Cable', level: 'Beginner', sets: 3, reps: '15-20', rest: '45s', calories: 55, faIcon: faTornado, color: '#6ee7b7', desc: 'Kneel facing cable, crunch down rounding spine, hold at bottom.' },
  { id: 'e21', name: 'Dragon Flag', muscle: 'Core', equipment: 'Bodyweight', level: 'Advanced', sets: 3, reps: '6-8', rest: '90s', calories: 85, faIcon: faDragon, color: '#a7f3d0', desc: 'Hold bench behind head, raise body straight, lower with control.' },
];

import { faBoltLightning as faLightning, faFire, faBuildingColumns } from '@fortawesome/free-solid-svg-icons';

export const WORKOUT_PLANS = [
  {
    id: 'w1',
    name: 'Power Hypertrophy',
    goal: 'Muscle Gain',
    duration: '12 weeks',
    daysPerWeek: 5,
    level: 'Intermediate',
    faIcon: faLightning,
    color: '#c8f135',
    description: 'Combines heavy compound lifts with hypertrophy volume for maximum size and strength gains.',
    schedule: [
      { day: 'Monday', focus: 'Chest & Triceps', exercises: ['e1', 'e2', 'e3', 'e17'] },
      { day: 'Tuesday', focus: 'Back & Biceps', exercises: ['e5', 'e6', 'e7', 'e8', 'e16'] },
      { day: 'Wednesday', focus: 'Legs', exercises: ['e12', 'e13', 'e14', 'e15'] },
      { day: 'Thursday', focus: 'Shoulders & Arms', exercises: ['e9', 'e10', 'e11', 'e16', 'e18'] },
      { day: 'Friday', focus: 'Full Body Power', exercises: ['e5', 'e12', 'e9', 'e1'] },
    ]
  },
  {
    id: 'w2',
    name: 'Fat Furnace',
    goal: 'Fat Loss',
    duration: '8 weeks',
    daysPerWeek: 4,
    level: 'Beginner',
    faIcon: faFire,
    color: '#ff7b35',
    description: 'High-intensity circuit training to maximize calorie burn and preserve lean muscle.',
    schedule: [
      { day: 'Monday', focus: 'Upper Circuit', exercises: ['e2', 'e8', 'e10', 'e16', 'e20'] },
      { day: 'Wednesday', focus: 'Lower Circuit', exercises: ['e14', 'e15', 'e13', 'e19'] },
      { day: 'Friday', focus: 'Full Body Blast', exercises: ['e6', 'e12', 'e9', 'e19', 'e20'] },
      { day: 'Saturday', focus: 'Core & Cardio', exercises: ['e19', 'e20', 'e21'] },
    ]
  },
  {
    id: 'w3',
    name: 'Strength Foundation',
    goal: 'Strength',
    duration: '16 weeks',
    daysPerWeek: 3,
    level: 'Advanced',
    faIcon: faBuildingColumns,
    color: '#ff3d3d',
    description: 'Linear progression on the big 4 lifts. Simple, brutal, effective.',
    schedule: [
      { day: 'Monday', focus: 'Squat + Press', exercises: ['e12', 'e9', 'e4'] },
      { day: 'Wednesday', focus: 'Deadlift + Row', exercises: ['e5', 'e7', 'e6'] },
      { day: 'Friday', focus: 'Squat + Bench', exercises: ['e12', 'e1', 'e5'] },
    ]
  },
];

import { faUtensils, faLeaf } from '@fortawesome/free-solid-svg-icons';

export const DIET_PLANS = [
  {
    id: 'd1',
    name: 'Lean Bulk Protocol',
    goal: 'Muscle Gain',
    calories: 3200,
    protein: 200,
    carbs: 380,
    fat: 90,
    faIcon: faUtensils,
    color: '#c8f135',
    meals: [
      {
        time: '7:00 AM', name: 'Power Breakfast',
        foods: [
          { name: 'Whole Eggs', amount: '4 large', calories: 280, protein: 24, carbs: 2, fat: 20 },
          { name: 'Oats', amount: '100g', calories: 380, protein: 13, carbs: 67, fat: 7 },
          { name: 'Banana', amount: '1 medium', calories: 89, protein: 1, carbs: 23, fat: 0 },
          { name: 'Whole Milk', amount: '250ml', calories: 149, protein: 8, carbs: 12, fat: 8 },
        ]
      },
      {
        time: '10:30 AM', name: 'Mid-Morning Fuel',
        foods: [
          { name: 'Greek Yogurt', amount: '200g', calories: 130, protein: 20, carbs: 8, fat: 2 },
          { name: 'Mixed Nuts', amount: '30g', calories: 185, protein: 5, carbs: 6, fat: 16 },
          { name: 'Apple', amount: '1 medium', calories: 72, protein: 0, carbs: 19, fat: 0 },
        ]
      },
      {
        time: '1:00 PM', name: 'Muscle Lunch',
        foods: [
          { name: 'Chicken Breast', amount: '200g', calories: 330, protein: 62, carbs: 0, fat: 7 },
          { name: 'Brown Rice', amount: '150g cooked', calories: 165, protein: 4, carbs: 35, fat: 1 },
          { name: 'Broccoli', amount: '200g', calories: 54, protein: 5, carbs: 10, fat: 0 },
          { name: 'Olive Oil', amount: '1 tbsp', calories: 119, protein: 0, carbs: 0, fat: 14 },
        ]
      },
      {
        time: '4:00 PM', name: 'Pre-Workout',
        foods: [
          { name: 'Whey Protein Shake', amount: '1 scoop', calories: 120, protein: 25, carbs: 5, fat: 2 },
          { name: 'Sweet Potato', amount: '150g', calories: 129, protein: 2, carbs: 30, fat: 0 },
          { name: 'Coffee', amount: '1 cup', calories: 5, protein: 0, carbs: 0, fat: 0 },
        ]
      },
      {
        time: '7:00 PM', name: 'Post-Workout Feast',
        foods: [
          { name: 'Salmon Fillet', amount: '200g', calories: 412, protein: 44, carbs: 0, fat: 25 },
          { name: 'White Rice', amount: '200g cooked', calories: 260, protein: 5, carbs: 57, fat: 0 },
          { name: 'Spinach Salad', amount: '100g', calories: 23, protein: 3, carbs: 4, fat: 0 },
        ]
      },
      {
        time: '10:00 PM', name: 'Night Recovery',
        foods: [
          { name: 'Cottage Cheese', amount: '200g', calories: 164, protein: 28, carbs: 6, fat: 4 },
          { name: 'Casein Protein', amount: '1 scoop', calories: 110, protein: 24, carbs: 3, fat: 1 },
          { name: 'Almond Butter', amount: '1 tbsp', calories: 98, protein: 4, carbs: 3, fat: 9 },
        ]
      },
    ]
  },
  {
    id: 'd2',
    name: 'Shred Protocol',
    goal: 'Fat Loss',
    calories: 1800,
    protein: 180,
    carbs: 150,
    fat: 60,
    faIcon: faLeaf,
    color: '#ff7b35',
    meals: [
      {
        time: '7:00 AM', name: 'Lean Breakfast',
        foods: [
          { name: 'Egg Whites', amount: '6 large', calories: 102, protein: 21, carbs: 0, fat: 0 },
          { name: 'Whole Egg', amount: '1 large', calories: 70, protein: 6, carbs: 0, fat: 5 },
          { name: 'Spinach', amount: '100g', calories: 23, protein: 3, carbs: 4, fat: 0 },
          { name: 'Black Coffee', amount: '1 cup', calories: 5, protein: 0, carbs: 0, fat: 0 },
        ]
      },
      {
        time: '12:00 PM', name: 'Shred Lunch',
        foods: [
          { name: 'Turkey Breast', amount: '180g', calories: 270, protein: 54, carbs: 0, fat: 6 },
          { name: 'Quinoa', amount: '100g cooked', calories: 120, protein: 4, carbs: 22, fat: 2 },
          { name: 'Mixed Vegetables', amount: '200g', calories: 70, protein: 4, carbs: 14, fat: 0 },
          { name: 'Lemon Juice', amount: '1 tbsp', calories: 4, protein: 0, carbs: 1, fat: 0 },
        ]
      },
      {
        time: '3:30 PM', name: 'Pre-Workout',
        foods: [
          { name: 'Whey Isolate', amount: '1 scoop', calories: 100, protein: 25, carbs: 1, fat: 0 },
          { name: 'Rice Cakes', amount: '2 pieces', calories: 70, protein: 1, carbs: 15, fat: 0 },
        ]
      },
      {
        time: '7:00 PM', name: 'Dinner',
        foods: [
          { name: 'Tilapia', amount: '200g', calories: 218, protein: 45, carbs: 0, fat: 4 },
          { name: 'Asparagus', amount: '200g', calories: 40, protein: 4, carbs: 7, fat: 0 },
          { name: 'Cauliflower Rice', amount: '200g', calories: 50, protein: 4, carbs: 10, fat: 0 },
        ]
      },
    ]
  },
];

import { faPills as faPill, faFlask, faDroplet, faMoon } from '@fortawesome/free-solid-svg-icons';

export const SUPPLEMENTS = [
  { name: 'Whey Protein', timing: 'Post-Workout', dose: '25-30g', benefit: 'Muscle repair & growth', faIcon: faPill, color: '#c8f135', priority: 'Essential' },
  { name: 'Creatine Monohydrate', timing: 'Daily', dose: '5g', benefit: 'Strength & power output', faIcon: faFlask, color: '#ff7b35', priority: 'Essential' },
  { name: 'Pre-Workout', timing: '30min before', dose: '1 scoop', benefit: 'Energy & focus', faIcon: faLightning, color: '#fbbf24', priority: 'Optional' },
  { name: 'Omega-3 Fish Oil', timing: 'With meals', dose: '2-3g EPA+DHA', benefit: 'Joint health & inflammation', faIcon: faDroplet, color: '#06b6d4', priority: 'Recommended' },
  { name: 'Vitamin D3', timing: 'Morning', dose: '2000-5000 IU', benefit: 'Testosterone & immunity', faIcon: faFeather, color: '#fbbf24', priority: 'Recommended' },
  { name: 'Magnesium', timing: 'Night', dose: '300-400mg', benefit: 'Sleep & recovery', faIcon: faMoon, color: '#818cf8', priority: 'Recommended' },
  { name: 'Caffeine', timing: '30min before', dose: '150-200mg', benefit: 'Performance & fat loss', faIcon: faLightning, color: '#8b5cf6', priority: 'Optional' },
  { name: 'Casein Protein', timing: 'Bedtime', dose: '30-40g', benefit: 'Overnight muscle repair', faIcon: faPill, color: '#ec4899', priority: 'Optional' },
];

export const PROGRESS_DATA = [
  { week: 'W1', weight: 80, bench: 100, squat: 120, deadlift: 150 },
  { week: 'W2', weight: 80.5, bench: 102.5, squat: 122.5, deadlift: 155 },
  { week: 'W3', weight: 81, bench: 105, squat: 125, deadlift: 157.5 },
  { week: 'W4', weight: 81.2, bench: 107.5, squat: 127.5, deadlift: 162.5 },
  { week: 'W5', weight: 81.8, bench: 110, squat: 130, deadlift: 165 },
  { week: 'W6', weight: 82, bench: 112.5, squat: 132.5, deadlift: 170 },
  { week: 'W7', weight: 82.5, bench: 115, squat: 135, deadlift: 172.5 },
  { week: 'W8', weight: 83, bench: 117.5, squat: 140, deadlift: 177.5 },
];

export const MUSCLE_GROUPS = ['All', 'Chest', 'Back', 'Shoulders', 'Legs', 'Arms', 'Core'];
export const EQUIPMENT_TYPES = ['All', 'Barbell', 'Dumbbell', 'Cable', 'Machine', 'Bodyweight'];
export const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export const AI_QUICK_PROMPTS = [
  "Build me a 4-day muscle gain plan",
  "What should I eat post-workout?",
  "How do I fix my bench press form?",
  "Best exercises for bigger arms?",
  "Create a beginner gym routine",
  "How much protein do I need daily?",
  "What's the best split for hypertrophy?",
  "Explain progressive overload",
];

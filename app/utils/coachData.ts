// app/utils/coachData.ts
const API_URL = '/api/coach';
const useMock = false; // set to true for offline testing

export async function getCoachData() {
  if (useMock) {
    return {
      wakeUpTime: "6:00 AM",
      mealPlan: {
        breakfast: "Oatmeal with banana and almonds",
        lunch: "Grilled chicken salad with mixed greens",
        dinner: "Baked salmon with quinoa and vegetables"
      },
      nextRun: {
        time: "7:00 AM",
        distance: "5 km"
      }
    };
  }

  const prompt = `
    You are my personal running and nutrition coach AI.
    Give me:
    1. My ideal wake-up time
    2. A healthy breakfast, lunch, and dinner plan
    3. My next run schedule (time + distance goal)
    Format it as JSON with keys: wakeUpTime, mealPlan {breakfast,lunch,dinner}, nextRun {time,distance}.
  `;

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch coach data');
    }

    const data = await response.json();
    return JSON.parse(data.content);
  } catch (error) {
    console.error('Error fetching coach data:', error);
    throw error;
  }
}

export async function getMealPlanDetails(mealPlan: { breakfast: string; lunch: string; dinner: string }) {
  if (useMock) {
    return "This meal plan is designed to balance complex carbs, lean protein, and healthy fats for sustained energy.";
  }

  const prompt = `
    Analyze this meal plan and provide detailed nutritional insights:
    - Breakfast: ${mealPlan.breakfast}
    - Lunch: ${mealPlan.lunch}
    - Dinner: ${mealPlan.dinner}
    
    Include:
    1. Macronutrient breakdown
    2. Key vitamins and minerals
    3. Benefits for a runner
    4. Any suggested improvements
  `;

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch meal plan details');
    }

    const data = await response.json();
    return data.content;
  } catch (error) {
    console.error('Error fetching meal plan details:', error);
    throw error;
  }
}

export async function getRunPlanDetails(runPlan: { time: string; distance: string }) {
  if (useMock) {
    return "Your run is timed to match your energy peak after waking and eating. Keep an easy pace for the first km, then gradually increase.";
  }

  const prompt = `
    You are my personal running coach.
    My next scheduled run:
    Time: ${runPlan.time}
    Distance goal: ${runPlan.distance}

    Give me:
    - Warmup guidance
    - Pacing strategy
    - Hydration tip
    Format in a friendly, step-by-step style.
  `;

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch run plan details');
    }

    const data = await response.json();
    return data.content;
  } catch (error) {
    console.error('Error fetching run plan details:', error);
    throw error;
  }
}

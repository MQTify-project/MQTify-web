import { ref } from 'vue';

const selectedPlan = ref(null);
const selectedBilling = ref('monthly'); // 'monthly' | 'yearly'

export function usePlanSelection() {
  const selectPlan = (planName, billingCycle = 'monthly') => {
    selectedPlan.value = planName;
    selectedBilling.value = billingCycle;

    // Smooth scroll down to consultation section
    const el = document.getElementById('consultation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const clearSelection = () => {
    selectedPlan.value = null;
  };

  return {
    selectedPlan,
    selectedBilling,
    selectPlan,
    clearSelection
  };
}
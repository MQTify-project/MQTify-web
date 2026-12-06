import { ref } from 'vue';
import router from '../router';

const selectedPlan = ref(null);
const selectedBilling = ref('monthly');

export function usePlanSelection() {
  const selectPlan = (planName, billingCycle = 'monthly') => {
    selectedPlan.value = planName;
    selectedBilling.value = billingCycle;

    const el = document.getElementById('consultation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push({ path: '/', hash: '#consultation' });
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
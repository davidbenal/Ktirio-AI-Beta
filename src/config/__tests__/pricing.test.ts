import {
  SUBSCRIPTION_PLANS,
  CREDIT_PACKS,
  getSubscriptionPlan,
  getCreditPack,
  getStripeReturnUrls
} from '../pricing';

describe('Pricing Configuration', () => {
  describe('SUBSCRIPTION_PLANS', () => {
    it('should have basic plan with correct structure', () => {
      const basic = SUBSCRIPTION_PLANS.basic;
      expect(basic.id).toBe('basic');
      expect(basic.name).toBe('Básico');
      expect(basic.monthlyCredits).toBe(1000);
      expect(basic.price).toBe(29.90);
      expect(basic.priceId).toBeDefined();
      expect(basic.features).toBeInstanceOf(Array);
      expect(basic.features.length).toBeGreaterThan(0);
    });

    it('should have pro plan with correct structure', () => {
      const pro = SUBSCRIPTION_PLANS.pro;
      expect(pro.id).toBe('pro');
      expect(pro.name).toBe('Pro');
      expect(pro.monthlyCredits).toBe(5000);
      expect(pro.price).toBe(99.90);
      expect(pro.priceId).toBeDefined();
      expect(pro.features).toBeInstanceOf(Array);
      expect(pro.popular).toBe(true);
    });

    it('should have pro plan with more credits than basic', () => {
      expect(SUBSCRIPTION_PLANS.pro.monthlyCredits).toBeGreaterThan(
        SUBSCRIPTION_PLANS.basic.monthlyCredits
      );
    });
  });

  describe('CREDIT_PACKS', () => {
    it('should have starter pack with correct structure', () => {
      const starter = CREDIT_PACKS.starter;
      expect(starter.id).toBe('starter');
      expect(starter.name).toBe('Inicial');
      expect(starter.credits).toBe(500);
      expect(starter.price).toBe(19.90);
      expect(starter.priceId).toBeDefined();
      expect(starter.validityDays).toBe(90);
    });

    it('should have standard pack marked as popular', () => {
      expect(CREDIT_PACKS.standard.popular).toBe(true);
    });

    it('should have large pack with savings percentage', () => {
      const large = CREDIT_PACKS.large;
      expect(large.savingsPercent).toBeDefined();
      expect(large.savingsPercent).toBe(25);
    });

    it('should have packs in ascending order by credits', () => {
      expect(CREDIT_PACKS.starter.credits).toBeLessThan(CREDIT_PACKS.standard.credits);
      expect(CREDIT_PACKS.standard.credits).toBeLessThan(CREDIT_PACKS.large.credits);
    });

    it('should have all packs with 90 day validity', () => {
      expect(CREDIT_PACKS.starter.validityDays).toBe(90);
      expect(CREDIT_PACKS.standard.validityDays).toBe(90);
      expect(CREDIT_PACKS.large.validityDays).toBe(90);
    });
  });

  describe('getSubscriptionPlan', () => {
    it('should return basic plan when requested', () => {
      const plan = getSubscriptionPlan('basic');
      expect(plan).toEqual(SUBSCRIPTION_PLANS.basic);
    });

    it('should return pro plan when requested', () => {
      const plan = getSubscriptionPlan('pro');
      expect(plan).toEqual(SUBSCRIPTION_PLANS.pro);
    });
  });

  describe('getCreditPack', () => {
    it('should return starter pack when requested', () => {
      const pack = getCreditPack('starter');
      expect(pack).toEqual(CREDIT_PACKS.starter);
    });

    it('should return standard pack when requested', () => {
      const pack = getCreditPack('standard');
      expect(pack).toEqual(CREDIT_PACKS.standard);
    });

    it('should return large pack when requested', () => {
      const pack = getCreditPack('large');
      expect(pack).toEqual(CREDIT_PACKS.large);
    });
  });

  describe('getStripeReturnUrls', () => {
    it('should return URLs with correct structure', () => {
      const urls = getStripeReturnUrls();
      expect(urls.success).toBeDefined();
      expect(urls.cancel).toBeDefined();
    });

    it('should have success URL pointing to checkout success', () => {
      const urls = getStripeReturnUrls();
      expect(urls.success).toContain('/checkout/success');
    });

    it('should have cancel URL pointing to pricing page', () => {
      const urls = getStripeReturnUrls();
      expect(urls.cancel).toContain('/pricing');
    });
  });

  describe('Price consistency', () => {
    it('should have pro plan more expensive than basic', () => {
      expect(SUBSCRIPTION_PLANS.pro.price).toBeGreaterThan(SUBSCRIPTION_PLANS.basic.price);
    });

    it('should have larger packs more expensive than smaller ones', () => {
      expect(CREDIT_PACKS.standard.price).toBeGreaterThan(CREDIT_PACKS.starter.price);
      expect(CREDIT_PACKS.large.price).toBeGreaterThan(CREDIT_PACKS.standard.price);
    });
  });
});

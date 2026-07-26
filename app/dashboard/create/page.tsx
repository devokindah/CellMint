'use client';

import { useEffect, useState, useTransition } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { tokenFormSchema } from '@/lib/validators/tokenSchema';
import { TokenFormData } from '@/types';
import WizardProgress from '@/components/wizard/WizardProgress';
import Step1Identity from '@/components/wizard/Step1Identity';
import Step2Economics from '@/components/wizard/Step2Economics';
import Step3Review from '@/components/wizard/Step3Review';
import DeployAnimation from '@/components/wizard/DeployAnimation';
import SuccessScreen from '@/components/wizard/SuccessScreen';
import { useTokenStore } from '@/lib/store/tokenStore';
import { useWalletStore } from '@/lib/store/walletStore';
import { Token } from '@/types';

type WizardState = 'form' | 'deploying' | 'success';

export default function CreateTokenPage() {
  const [step, setStep] = useState(1);
  const [wizardState, setWizardState] = useState<WizardState>('form');
  const [deployStep, setDeployStep] = useState(0);
  const [deployedToken, setDeployedToken] = useState<Token | null>(null);
  const [deploymentError, setDeploymentError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const { deployToken } = useTokenStore();
  const { address, network } = useWalletStore();

  const methods = useForm<TokenFormData>({
    resolver: zodResolver(tokenFormSchema),
    defaultValues: {
      name: '',
      symbol: '',
      description: '',
      logoUrl: '',
      website: '',
      twitter: '',
      discord: '',
      telegram: '',
      totalSupply: '',
      decimals: 8,
      ownerAddress: address || '',
    },
  });

  useEffect(() => {
    const current = methods.getValues('ownerAddress');

    if (!current && address) {
      methods.setValue('ownerAddress', address, { shouldValidate: true });
    }
  }, [address, methods]);

  const handleDeploy = async () => {
    setWizardState('deploying');
    setDeployStep(0);
    setDeploymentError(null);

    for (let i = 0; i < 5; i++) {
      await new Promise((r) => setTimeout(r, 1200));
      setDeployStep(i + 1);
    }

    const formData = methods.getValues();
    const creatorAddress = address || formData.ownerAddress;

    startTransition(() => {
      try {
        const token = deployToken(formData, creatorAddress, network);
        setDeployedToken(token);
        setWizardState('success');
      } catch (error) {
        setDeploymentError(error instanceof Error ? error.message : 'Deployment failed');
        setWizardState('form');
        setStep(3);
      }
    });
  };

  const handleCreateAnother = () => {
    methods.reset();
    setStep(1);
    setWizardState('form');
    setDeployStep(0);
    setDeployedToken(null);
  };

  if (wizardState === 'deploying') {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
          <DeployAnimation currentStep={deployStep} />
        </div>
      </div>
    );
  }

  if (wizardState === 'success' && deployedToken) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
          <SuccessScreen token={deployedToken} onCreateAnother={handleCreateAnother} />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <WizardProgress currentStep={step} />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
        <FormProvider {...methods}>
          {deploymentError && (
            <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {deploymentError}
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (step === 3) {
                handleDeploy();
              } else {
                setStep(step + 1);
              }
            }}
          >
            {step === 1 && <Step1Identity />}
            {step === 2 && <Step2Economics />}
            {step === 3 && (
              <Step3Review
                onDeploy={handleDeploy}
                isDeploying={isPending}
              />
            )}

            {step < 3 && (
              <div className="flex gap-3 mt-8">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="flex-1 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    Back
                  </button>
                )}
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-shadow"
                >
                  Continue
                </button>
              </div>
            )}
          </form>
        </FormProvider>
      </div>
    </div>
  );
}

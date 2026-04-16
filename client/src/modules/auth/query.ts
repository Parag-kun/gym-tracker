import { useMutation } from "@tanstack/react-query";

import { useAPIError } from "@/utils/query";

import { loginWithEmail, verifyOTP } from "./api";

export const useLoginWithEmailMutation = (
  options: Omit<Parameters<typeof useMutation>[0], "mutationFn">,
  queryClient?: Parameters<typeof useMutation>[1],
) => {
  return useMutation(
    {
      mutationFn: loginWithEmail,
      onError: useAPIError("Login Failed"),
      ...options,
    },
    queryClient,
  );
};

export const useVerifyOTPMutation = (
  options: Omit<Parameters<typeof useMutation>[0], "mutationFn">,
  queryClient?: Parameters<typeof useMutation>[1],
) => {
  return useMutation(
    {
      mutationFn: verifyOTP,
      onError: useAPIError("Verification Failed"),
      ...options,
    },
    queryClient,
  );
};

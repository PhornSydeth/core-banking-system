package com.banking.core.lite.common.exception;

public class UnverifiedUserException extends BankingException {
    public UnverifiedUserException(String message) {
        super(403, message);
    }

    public UnverifiedUserException() {
        super(403, "Unable to deposit money or Recieve Money. Please verify your account!");
    }
}

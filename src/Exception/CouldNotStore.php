<?php

namespace App\Exception;

use RuntimeException;
use Throwable;

final class CouldNotStore extends RuntimeException
{
    private function __construct($message = "", $code = 0, Throwable $previous = null)
    {
        parent::__construct('Could not persist content, '. $message, $code, $previous);
    }

    public static function becauseWasAnError(Throwable $exception): CouldNotStore
    {
        return new self('because was a error: '. $exception->getMessage(), 10001, $exception);
    }

}

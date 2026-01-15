<?php

namespace App\Exception;

final class NotFoundException extends \Exception
{
    public function __construct(string $sql, array $parameters = [])
    {
        parent::__construct(sprintf('Resource not found. The query is: %s , %s', $sql, \implode(", ", $parameters)), 404);
    }
}

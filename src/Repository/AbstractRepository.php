<?php

namespace App\Repository;


use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;

abstract class AbstractRepository extends ServiceEntityRepository
{
    public const MAX_PER_PAGE = 10;

    public function register(object $model): void
    {
        $this->getEntityManager()->persist($model);
    }

    public function remove(object $model): void
    {
        $this->getEntityManager()->remove($model);
        $this->apply();
    }

    public function apply(): void
    {
        $this->getEntityManager()->flush();
    }
}

<?php

namespace App\Repository;

use App\Entity\Activity;
use App\Exception\CouldNotStore;
use Doctrine\Persistence\ManagerRegistry;

final class ActivityStore  extends AbstractRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Activity::class);
    }

    public function store(Activity $activity): void
    {
        try {
            $this->getEntityManager()->persist($activity);
            $this->getEntityManager()->flush();

        } catch (\Throwable $exception) {
            throw CouldNotStore::becauseWasAnError($exception);
        }
    }

    public function ofId(string $activityId): ?Activity
    {
        return $this->find($activityId);
    }

    public function ofFilename(string $filename): ?Activity
    {
        $queryBuilder = $this->createQueryBuilder('activity');
        $queryBuilder->where('activity.filename = :filename');
        $queryBuilder->setParameter('filename', $filename);

        try {
            return $queryBuilder->getQuery()->getOneOrNullResult();
        } catch (\Exception $exception) {
            return null;
        }
    }
}

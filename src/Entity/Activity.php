<?php

namespace App\Entity;

use App\Repository\ActivityStore;
use DateTime;
use Doctrine\ORM\Mapping as ORM;
#[ORM\Entity(repositoryClass: ActivityStore::class,)]
#[ORM\Table(name: "activities")]
class Activity
{
    #[ORM\Id]
    #[ORM\Column]
    private ?string $id = null;

    #[ORM\Column(length: 255)]
    private string $filename;

    #[ORM\Column]
    private DateTime $date;

    #[ORM\Column]
    private int $distance;
    #[ORM\Column]
    private int $time;
    #[ORM\Column]
    private int $avgSpeed;
    #[ORM\Column]
    private int $totalAscent;

    #[ORM\Column(nullable: true)]
    private ?int $avgPower = null;

    protected function __construct(){

    }
    public static function create(
        ?string $id,
        string $filename,
        DateTime $date,
        int $distance,
        int $time,
        int $avgSpeed,
        int $totalAscent,
        ?int $avgPower
    ): Activity {
        $object             = new self();
        $object->id          = $id;
        $object->filename    = $filename;
        $object->date        = $date;
        $object->distance    = $distance;
        $object->time        = $time;
        $object->avgSpeed    = $avgSpeed;
        $object->totalAscent = $totalAscent;
        $object->avgPower    = $avgPower;

        return $object;
    }

    public function getId(): ?string
    {
        return $this->id;
    }

    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'filename' => $this->filename,
            'date' => $this->date->format('Y-m-d'),
            'distance' => $this->distance,
            'time' => $this->time,
            'avgSpeed' => $this->avgSpeed,
            'totalAscent' => $this->totalAscent,
            'avgPower' => $this->avgPower,
        ];
    }
}

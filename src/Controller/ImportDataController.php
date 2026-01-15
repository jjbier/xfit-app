<?php

declare(strict_types=1);

namespace App\Controller;

use App\Entity\Activity;
use App\Repository\ActivityStore;
use DateTime;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\File\Exception\FileException;
use Symfony\Component\HttpFoundation\File\UploadedFile;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/import-data', methods: ['POST'])]
final class ImportDataController extends AbstractController
{
    private ActivityStore $activityStore;
    private readonly string $uploadDirectory;

    public function __construct(ActivityStore $activityStore, string $uploadDirectory)
    {
        $this->uploadDirectory = $uploadDirectory;
        $this->activityStore   = $activityStore;
    }

    public function __invoke(Request $request): JsonResponse
    {
        $fitFile = $request->files->get('fitFile');
        if (empty($fitFile)) {
            return new JsonResponse(['success' => false, 'message' => 'The file are empty.']);
        }

        /** @var UploadedFile $fitFile */
        $originalFilename = \pathinfo($fitFile->getClientOriginalName(), PATHINFO_FILENAME);
        $activity          = $this->activityStore->ofFilename($originalFilename);
        if (null !== $activity) {
            return new JsonResponse(['success' => false, 'message' => 'This file has already been uploaded.', 'item' => $activity->toArray()]);
        }

        $extension      = \pathinfo($fitFile->getClientOriginalName(), PATHINFO_EXTENSION);
        $activityId     = uniqid();
        $newFilename    = $activityId.'.'.$extension;

        try {
            $fitFile->move($this->uploadDirectory, $newFilename);
            $activity = Activity::create($activityId, $originalFilename, new DateTime(), 0, 0, 0, 0, 0);
            $this->activityStore->store($activity);

        } catch (FileException $e) {
            return new JsonResponse(['success' => false, 'message' => $e->getMessage()]);
        }

        return new JsonResponse(['success' => true, 'message' => 'Import Complete.']);
    }
}

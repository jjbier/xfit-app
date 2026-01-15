import { Button, Stack, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Dropzone from 'react-dropzone'
import {useDropzone} from 'react-dropzone';

import paths from 'routes/paths';
import Image from 'components/base/Image';
import image from 'images/illustrations/2.webp';
import {useCallback, useState} from "react";
import IconifyIcon from "../../components/base/IconifyIcon";

const dropzoneStyle = {
    border: '2px dashed #0087F7',
    borderRadius: '5px',
    padding: '20px',
    textAlign: 'center',
    cursor: 'pointer'
};

const ImportData = () => {
    const [files, setFiles] = useState([]);
    const [importedResponses, setImportedResponses] = useState([]);

    const onDropHandler = useCallback((acceptedFiles:File[]):void => {
        setFiles(acceptedFiles.map(file => Object.assign(file, {
            preview: URL.createObjectURL(file)
        })));
    }, []);
    const onImportDataHandler = () => {

        // Append each file to the formData
        files.forEach((file) => {
            const formData = new FormData();
            formData.append('fitFile', file);
            fetch('http://localhost:8000/api/import-data', {
                method: 'POST',
                body: formData,
            })
                .then(response => response.json()) // Parse the JSON from the response
                .then(data => {
                        setImportedResponses(prev => [data, ...prev                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     ]);
                }) // Log the response data
                .catch(error => console.error('Error:', error)); // Handle errors
        });
    };
    const  removeFileHandler = (file:File):void => {
        setFiles(prev => prev.filter(item => item !== file ))
    }
    const renderImportedMessages = (response, currentFile ) => {
        if (currentFile.name != response.fitFile.name) {
            return null;
        }

        console.log("renderImportedMessages", response, currentFile);
        return (response.message);
    }
    const thumbsFiles = files.map(file => (
        <Typography key={file.name} variant="h5" sx={{fontWeight: 'light', color: 'text.secondary'}}>
            {file.name} - {(file.size / 1024).toFixed(2)}kb &nbsp;
            {importedResponses.length == 0 ?
            <IconifyIcon
                flipOnRTL
                icon="material-symbols:trash"
                sx={{ fontSize: '18px !important' }}
                onClick={() => removeFileHandler(file)}
            />:
             importedResponses.map(item => renderImportedMessages(item, file))
            }
        </Typography>
    ));

    const renderPaperLeft = (
        <Paper sx={{
            gridColumn: {xs: '1/-1', md: '2/7', lg: '3/7', xl: '3/7'},
            gridRow: {md: '1/-1'},
            p: {xs: 3, lg: 3},
            position: 'relative',
        }}  id='block-left'>
            <Paper background={1} sx={{
                position: 'absolute',
                inset: 0,
                height: '25%',
                width: 1,
            }} />
            <Stack direction="column" sx={{
                justifyContent: { md: 'flex-end' },
                rowGap: 1,
                textAlign: { xs: 'center', md: 'end' },
                height: 1,
                position: 'relative',
            }} >
                {thumbsFiles}
                <Button
                    href={paths.documentation}
                    target="_blank"
                    variant="contained"
                    color="primary" sx={{width: 1}}
                    disabled={!(files.length > 0)}
                    onClick={(e) => onImportDataHandler()}
                >
                    Import data
                </Button>

            </Stack>
        </Paper>
    );

    const renderPaperRight = (
        <Dropzone onDrop={onDropHandler} >
            {({getRootProps, getInputProps}) => (
            <Paper id='block-right' sx={{
                gridColumn: { xs: '1/-1', md: '7/12', lg: '7/11', xl: '6/11' },
                gridRow: { md: '1/-1' },
                p: { xs: 3, lg: 5 },
                position: 'relative',
                order: { xs: 1, md: 0 },
            }} background={1} {...getRootProps()}>
                <Paper sx={{ position: 'absolute', inset: 0, height: '25%', width: 1 }} />
                    <Box sx={{
                    width: 1,
                    maxWidth: '25rem',
                    margin: '0 auto',
                    textAlign: 'center',
                    position: 'relative'
                }}>
                <Box sx={{maxWidth: 325, height: 405, p: 4}}>
                    <Image src={image} width="100%" height="100%" alt="rocket"/>
                </Box>
                    <Typography  variant="h6" sx={{
                        color: 'text.secondary',
                        mb: 2,
                        fontWeight: 500}} >
                        Drag 'n' drop some files here, or click to select files!
                    </Typography>
                    <input {...getInputProps()} />
                </Box>
            </Paper>
            )}
        </Dropzone>
    );
    const renderBox = () => {
        return (
            <Box sx={{
                display: 'grid',
                alignContent: {md: 'center'},
                height: 1,
                py: 10,
            }}>
                <Box sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(12, 1fr)',
                    gridTemplateRows: { md: '1fr' }
                }}>
                    {renderPaperRight}
                    {renderPaperLeft}
                </Box>
            </Box>
        );
    }

    return (renderBox());
};

export default ImportData;

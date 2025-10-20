import Modal, { ModalProps } from '@mui/material/Modal';
import CloseIcon from '@mui/icons-material/Close';
import { ReactElement } from 'react';

interface ModalNewProps extends Omit<ModalProps, "open" | "onClose" | "children"> {
    open: boolean;
    handleClose(): void;
    width?: number;
    height?: number;
    children: ReactElement[] | ReactElement;
}

export default function MMModal({ open, handleClose, children, width, height, ...props }: ModalNewProps) {
    return (
        <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
            { ...props }
        >
            <div className='w-full h-full flex justify-center items-center'>
                <div className='bg-white rounded-[12px] w-[70%] h-[70%] overflow-hidden'>
                    <div className='w-full bg-white h-[60px] flex justify-end items-center px-6'>
                        <CloseIcon className='w-[20px] h-[20px] text-gray-400'/>
                    </div>
                    <div className='w-full h-full bg-white px-[40px]'>
                        { children }
                    </div>
                </div>
            </div>
        </Modal>
    );
}